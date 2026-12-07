import type { ContactFormData, ContactServiceId, ContactValidationError } from '../types/contact'

export const CONTACT_SERVICE_LABELS: Record<ContactServiceId, string> = {
  firma: 'Firma Electrónica (Persona Natural / Compañía)',
  facturador: 'Licencia Facturador ERP (Mensual / Anual)',
  freelance: 'Desarrollo Freelance / A medida',
  otro: 'Consulta general'
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_FORMAT_RE = /^\+?[\d\s().-]{7,20}$/

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim()
  if (!PHONE_FORMAT_RE.test(trimmed)) {
    return false
  }
  const digits = trimmed.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}

export function isValidContactChannel(value: string): boolean {
  return isValidEmail(value) || isValidPhone(value)
}

export function isContactServiceId(value: unknown): value is ContactServiceId {
  return typeof value === 'string' && value in CONTACT_SERVICE_LABELS
}

export function validateContactInput(input: Partial<ContactFormData>): ContactValidationError[] {
  const errors: ContactValidationError[] = []

  const name = typeof input.name === 'string' ? input.name.trim() : ''
  if (name.length < 2 || name.length > 100) {
    errors.push({
      name: 'name',
      message: 'Ingresa tu nombre o el de tu negocio (entre 2 y 100 caracteres).'
    })
  }

  const contact = typeof input.contact === 'string' ? input.contact.trim() : ''
  if (contact.length < 5 || contact.length > 150 || !isValidContactChannel(contact)) {
    errors.push({
      name: 'contact',
      message: 'Ingresa un correo electrónico válido (ej. tu@correo.com) o un número telefónico de al menos 7 dígitos.'
    })
  }

  if (!isContactServiceId(input.service)) {
    errors.push({
      name: 'service',
      message: 'Selecciona el tipo de servicio sobre el que deseas consultar.'
    })
  }

  const message = typeof input.message === 'string' ? input.message.trim() : ''
  if (message.length < 5 || message.length > 2000) {
    errors.push({
      name: 'message',
      message: 'Cuéntame brevemente qué necesitas (entre 5 y 2000 caracteres).'
    })
  }

  return errors
}
