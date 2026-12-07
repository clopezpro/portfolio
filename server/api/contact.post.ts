import type { ContactServiceId } from '#shared/types/contact'
import { CONTACT_SERVICE_LABELS, validateContactInput } from '#shared/utils/contact'

const TURNSTILE_EXPECTED_ACTION = 'contact'

interface TurnstileVerifyResponse {
  'success'?: boolean
  'action'?: string
  'hostname'?: string
  'error-codes'?: string[]
}

interface ContactPayload {
  name?: unknown
  contact?: unknown
  service?: unknown
  message?: unknown
  website?: unknown
  turnstileToken?: unknown
  ['cf-turnstile-response']?: unknown
}

// Almacenamiento en memoria por instancia serverless de Vercel (mitigación básica anti-spam)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitStore = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const cutoff = now - RATE_LIMIT_WINDOW_MS

  if (rateLimitStore.size > 1000) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter(ts => ts > cutoff)
      if (fresh.length === 0) {
        rateLimitStore.delete(key)
      } else {
        rateLimitStore.set(key, fresh)
      }
    }
  }

  const recent = (rateLimitStore.get(ip) ?? []).filter(ts => ts > cutoff)
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent)
    return true
  }

  recent.push(now)
  rateLimitStore.set(ip, recent)
  return false
}

function isSafeHttpsUrl(value: string): boolean {
  if (!value) {
    return false
  }
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export default defineEventHandler(async (event) => {
  const acceptHeader = getHeader(event, 'accept') || ''
  const wantsHtml = acceptHeader.includes('text/html') && !acceptHeader.includes('application/json')

  const originHeader = getHeader(event, 'origin')
  if (originHeader) {
    let originHost: string
    try {
      originHost = new URL(originHeader).host
    } catch {
      originHost = ''
    }
    const requestHost = getRequestHost(event, { xForwardedHost: true })
    if (!originHost || originHost !== requestHost) {
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        data: { message: 'Origen de solicitud no autorizado.' }
      })
    }
  }

  const body = await readBody<ContactPayload>(event).catch(() => null)
  if (!body || typeof body !== 'object') {
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=invalido#contacto', 303)
    }
    throw createError({
      statusCode: 400,
      statusMessage: 'Solicitud inválida',
      data: { message: 'Envía los datos del formulario en formato válido.' }
    })
  }

  const website = typeof body.website === 'string' ? body.website.trim() : ''
  if (website.length > 0) {
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=enviado#contacto', 303)
    }
    return { ok: true }
  }

  const ip
    = getHeader(event, 'x-vercel-forwarded-for')?.split(',')[0]?.trim()
      || getHeader(event, 'x-real-ip')?.trim()
      || getRequestIP(event, { xForwardedFor: false })
      || 'unknown'

  if (isRateLimited(ip)) {
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=limite#contacto', 303)
    }
    throw createError({
      statusCode: 429,
      statusMessage: 'Demasiadas solicitudes',
      data: {
        message: 'Has enviado varias consultas seguidas. Intenta nuevamente en unos minutos o escribe a clopezpro@outlook.com.'
      }
    })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const contact = typeof body.contact === 'string' ? body.contact.trim() : ''
  const rawService = typeof body.service === 'string' ? body.service.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  const validationErrors = validateContactInput({
    name,
    contact,
    service: rawService as ContactServiceId,
    message
  })

  if (validationErrors.length > 0) {
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=invalido#contacto', 303)
    }
    throw createError({
      statusCode: 400,
      statusMessage: 'Datos inválidos',
      data: {
        message: validationErrors[0]?.message || 'Revisa los datos ingresados.',
        errors: validationErrors
      }
    })
  }

  const config = useRuntimeConfig(event)

  if (config.turnstileSecretKey) {
    const token
      = (typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '')
        || (typeof body['cf-turnstile-response'] === 'string' ? body['cf-turnstile-response'].trim() : '')

    if (!token || token.length > 2048) {
      if (wantsHtml) {
        return sendRedirect(event, '/?contacto=invalido#contacto', 303)
      }
      throw createError({
        statusCode: 400,
        statusMessage: 'Verificación requerida',
        data: { message: 'Completa la verificación de seguridad antes de enviar tu consulta.' }
      })
    }

    const rawHostnames = (config.turnstileHostnames || '').trim()
    const defaultHostnames = import.meta.dev
      ? ['localhost', '127.0.0.1']
      : ['clopezpro.com', 'www.clopezpro.com']
    const expectedHostnames = new Set(
      (rawHostnames ? rawHostnames.split(',') : defaultHostnames)
        .map(hostname => hostname.trim().toLowerCase())
        .filter(Boolean)
    )

    if (expectedHostnames.size === 0) {
      if (wantsHtml) {
        return sendRedirect(event, '/?contacto=invalido#contacto', 303)
      }
      throw createError({
        statusCode: 403,
        statusMessage: 'Forbidden',
        data: { message: 'No se pudo validar la verificación anti-bot. Inténtalo nuevamente.' }
      })
    }

    try {
      const verifyBody = new URLSearchParams({
        secret: config.turnstileSecretKey,
        response: token
      })
      if (ip !== 'unknown') {
        verifyBody.set('remoteip', ip)
      }

      const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        signal: AbortSignal.timeout(10_000),
        body: verifyBody
      })
      const verifyResult = (verifyResponse.ok ? await verifyResponse.json() : null) as TurnstileVerifyResponse | null
      if (
        !verifyResponse.ok
        || verifyResult?.success !== true
        || verifyResult.action !== TURNSTILE_EXPECTED_ACTION
        || typeof verifyResult.hostname !== 'string'
        || !expectedHostnames.has(verifyResult.hostname.toLowerCase())
      ) {
        if (wantsHtml) {
          return sendRedirect(event, '/?contacto=invalido#contacto', 303)
        }
        throw createError({
          statusCode: 403,
          statusMessage: 'Verificación inválida',
          data: { message: 'No se pudo validar la verificación anti-bot. Inténtalo nuevamente.' }
        })
      }
    } catch (err) {
      if (err && typeof err === 'object' && 'statusCode' in err) {
        throw err
      }
      if (wantsHtml) {
        return sendRedirect(event, '/?contacto=error#contacto', 303)
      }
      throw createError({
        statusCode: 502,
        statusMessage: 'Verificación no disponible',
        data: { message: 'No se pudo completar la verificación de seguridad. Intenta nuevamente o escribe a clopezpro@outlook.com.' }
      })
    }
  }

  const hasTelegram = Boolean(config.telegramBotToken && config.telegramChatId)
  const hasWebhook = isSafeHttpsUrl(config.contactWebhookUrl)

  if (!hasTelegram && !hasWebhook) {
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=error#contacto', 303)
    }
    throw createError({
      statusCode: 503,
      statusMessage: 'Servicio temporalmente no disponible',
      data: {
        code: 'UNAVAILABLE',
        message: 'No fue posible enviar tu consulta automáticamente en este momento. Puedes enviarla directamente a clopezpro@outlook.com.'
      }
    })
  }

  const serviceKey = rawService as ContactServiceId
  const serviceLabel = CONTACT_SERVICE_LABELS[serviceKey]
  const timestamp = new Date().toISOString()

  const plainText = [
    'Nueva consulta desde clopezpro.com',
    `Servicio: ${serviceLabel}`,
    `Nombre: ${name}`,
    `Contacto del cliente: ${contact}`,
    `Fecha (UTC): ${timestamp}`,
    '',
    'Mensaje:',
    message
  ].join('\n')

  const deliveries: Promise<unknown>[] = []

  if (hasTelegram) {
    deliveries.push(
      fetch(`https://api.telegram.org/bot${config.telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          chat_id: config.telegramChatId,
          text: plainText,
          link_preview_options: { is_disabled: true }
        })
      }).then(async (res) => {
        const telegramData = await res.json().catch(() => null) as { ok?: boolean, description?: string } | null
        if (!res.ok || !telegramData?.ok) {
          throw new Error(`Telegram HTTP ${res.status}: ${telegramData?.description || 'error'}`)
        }
      })
    )
  }

  if (hasWebhook) {
    deliveries.push(
      fetch(config.contactWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          source: 'clopezpro.com',
          service: serviceKey,
          serviceLabel,
          name,
          contact,
          message,
          timestamp
        })
      }).then(async (res) => {
        if (!res.ok) {
          throw new Error(`Webhook HTTP ${res.status}`)
        }
      })
    )
  }

  const results = await Promise.allSettled(deliveries)
  const anySucceeded = results.some(result => result.status === 'fulfilled')

  if (!anySucceeded) {
    const sanitizedErrors = results
      .filter((r): r is PromiseRejectedResult => r.status === 'rejected')
      .map(r => (r.reason instanceof Error ? r.reason.message : 'Unknown error').replaceAll(config.telegramBotToken || '__NONE__', '[REDACTED]'))
    console.error('Contact delivery failed:', sanitizedErrors)
    if (wantsHtml) {
      return sendRedirect(event, '/?contacto=error#contacto', 303)
    }
    throw createError({
      statusCode: 502,
      statusMessage: 'Error de entrega',
      data: {
        code: 'DELIVERY_FAILED',
        message: 'No fue posible enviar tu consulta automáticamente en este momento. Puedes enviarla directamente a clopezpro@outlook.com.'
      }
    })
  }

  if (wantsHtml) {
    return sendRedirect(event, '/?contacto=enviado#contacto', 303)
  }

  return { ok: true }
})
