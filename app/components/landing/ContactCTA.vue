<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'
import type { FormError, FormErrorEvent, FormSubmitEvent } from '@nuxt/ui'
import type { ContactFormData, ContactServiceId } from '#shared/types/contact'
import { CONTACT_SERVICE_LABELS, isContactServiceId, validateContactInput } from '#shared/utils/contact'

interface TurnstileWindow extends Window {
  turnstile?: {
    render: (el: HTMLElement, options: {
      'sitekey': string
      'callback': (token: string) => void
      'expired-callback'?: () => void
      'error-callback'?: () => void
      'theme'?: 'light' | 'dark' | 'auto'
    }) => string
    reset: (widgetId?: string) => void
  }
}

const props = withDefaults(defineProps<{
  contact?: IndexCollectionItem['contact']
  defaultService?: ContactServiceId
  headingId?: string
}>(), {
  contact: undefined,
  defaultService: undefined,
  headingId: 'contact-heading'
})

const appConfig = useAppConfig()
const runtimeConfig = useRuntimeConfig()
const route = useRoute()
const globalConfig = computed(() => appConfig.global)
const { selectedService, selectService } = useContactIntent()

const defaultCopy = {
  badge: 'Contacto Directo',
  title: 'Cuéntame qué necesitas y te respondo personalmente',
  description: 'Déjame tu nombre, un breve comentario y el medio por el cual prefieres que te contacte. Cotizaciones sin compromiso para firmas electrónicas, licencias de Facturador o desarrollo freelance.',
  responseNote: 'Atención directa con Christian López — sin intermediarios ni bots.',
  services: [
    'Firmas Electrónicas al instante (RUC 0931048003001)',
    'Licencias Facturador mensuales o anuales',
    'Desarrollo de sistemas freelance a medida'
  ],
  serviceOptions: [
    {
      value: 'firma' as const,
      label: 'Firma Electrónica',
      description: 'Persona Natural o Compañía, emisión al instante.'
    },
    {
      value: 'facturador' as const,
      label: 'Licencia Facturador',
      description: 'Plan mensual o anual adaptado a tu negocio.'
    },
    {
      value: 'freelance' as const,
      label: 'Proyecto Freelance',
      description: 'Software a medida, ERP, web o integración SRI.'
    },
    {
      value: 'otro' as const,
      label: 'Otra consulta',
      description: 'Asesoría técnica o información general.'
    }
  ]
}

const contactCopy = computed(() => ({
  badge: props.contact?.badge ?? defaultCopy.badge,
  title: props.contact?.title ?? defaultCopy.title,
  description: props.contact?.description ?? defaultCopy.description,
  responseNote: props.contact?.responseNote ?? defaultCopy.responseNote,
  services: props.contact?.services?.length ? props.contact.services : defaultCopy.services,
  serviceOptions: props.contact?.serviceOptions?.length ? props.contact.serviceOptions : defaultCopy.serviceOptions
}))

const serviceRadioItems = computed(() =>
  contactCopy.value.serviceOptions.map(option => ({
    value: option.value,
    label: option.label,
    description: option.description
  }))
)

if (typeof route.query.servicio === 'string' && isContactServiceId(route.query.servicio)) {
  selectService(route.query.servicio)
} else if (props.defaultService) {
  selectService(props.defaultService)
}

const formRef = useTemplateRef('formRef')
const turnstileContainer = ref<HTMLElement | null>(null)
const turnstileToken = ref('')
let turnstileWidgetId: string | undefined

const formState = reactive<ContactFormData>({
  name: '',
  contact: '',
  service: selectedService.value,
  message: '',
  website: ''
})

watch(selectedService, (val) => {
  if (formState.service !== val) {
    formState.service = val
  }
}, { immediate: true })

watch(() => formState.service, (val) => {
  if (val && selectedService.value !== val) {
    selectService(val)
  }
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const serverError = ref('')
const showMailtoFallback = ref(false)

onMounted(() => {
  const statusQuery = route.query.contacto
  if (statusQuery === 'enviado') {
    submitSuccess.value = true
  } else if (statusQuery === 'limite') {
    showMailtoFallback.value = true
    serverError.value = 'Has enviado varias consultas seguidas. Intenta nuevamente en unos minutos o escribe a clopezpro@outlook.com.'
  } else if (statusQuery === 'invalido') {
    serverError.value = 'Revisa los datos ingresados e inténtalo nuevamente.'
  } else if (statusQuery === 'error') {
    showMailtoFallback.value = true
    serverError.value = 'No fue posible enviar tu consulta automáticamente en este momento. Puedes enviarla directamente a clopezpro@outlook.com.'
  }

  const siteKey = runtimeConfig.public.turnstileSiteKey
  if (siteKey && turnstileContainer.value) {
    initTurnstile(siteKey, turnstileContainer.value)
  }
})

function initTurnstile(siteKey: string, container: HTMLElement) {
  const win = window as TurnstileWindow
  const renderWidget = () => {
    if (!win.turnstile) {
      return
    }
    turnstileWidgetId = win.turnstile.render(container, {
      'sitekey': siteKey,
      'theme': 'auto',
      'callback': (token: string) => {
        turnstileToken.value = token
      },
      'expired-callback': () => {
        turnstileToken.value = ''
      },
      'error-callback': () => {
        turnstileToken.value = ''
      }
    })
  }

  if (win.turnstile) {
    renderWidget()
    return
  }

  const existingScript = document.querySelector('script[data-turnstile-script="true"]')
  if (existingScript) {
    existingScript.addEventListener('load', renderWidget, { once: true })
    return
  }

  const script = document.createElement('script')
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async = true
  script.defer = true
  script.dataset.turnstileScript = 'true'
  script.addEventListener('load', renderWidget, { once: true })
  document.head.appendChild(script)
}

function validateForm(state: Partial<ContactFormData>): FormError[] {
  return validateContactInput(state).map(err => ({
    name: err.name,
    message: err.message
  }))
}

function clearIfFixed(field: 'name' | 'contact' | 'message') {
  const currentErrors = formRef.value?.getErrors(field)
  if (!currentErrors?.length) {
    return
  }
  const stillHasError = validateContactInput(formState).some(err => err.name === field)
  if (!stillHasError) {
    formRef.value?.clear(field)
  }
}

function onFormError(event: FormErrorEvent) {
  const firstId = event.errors?.[0]?.id
  if (firstId && import.meta.client) {
    document.getElementById(firstId)?.focus()
  }
}

const composedEmailText = computed(() => {
  const label = CONTACT_SERVICE_LABELS[formState.service]
  return [
    `Servicio de interés: ${label}`,
    `Nombre: ${formState.name.trim() || '(No indicado)'}`,
    `Medio de contacto: ${formState.contact.trim() || '(No indicado)'}`,
    '',
    'Comentario:',
    formState.message.trim() || '(Sin comentario)'
  ].join('\n')
})

const mailtoHref = computed(() => {
  const label = CONTACT_SERVICE_LABELS[formState.service]
  const subject = encodeURIComponent(`Cotización: ${label}`)
  const body = encodeURIComponent(composedEmailText.value)
  return `mailto:${globalConfig.value.email}?subject=${subject}&body=${body}`
})

async function onSubmit(event: FormSubmitEvent<ContactFormData>) {
  submitSuccess.value = false
  serverError.value = ''
  showMailtoFallback.value = false
  isSubmitting.value = true

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: event.data.name.trim(),
        contact: event.data.contact.trim(),
        service: event.data.service,
        message: event.data.message.trim(),
        website: formState.website,
        turnstileToken: turnstileToken.value || undefined
      }
    })

    submitSuccess.value = true
    formState.name = ''
    formState.contact = ''
    formState.message = ''
    formState.website = ''
    turnstileToken.value = ''
    formRef.value?.clear()

    if (import.meta.client && turnstileWidgetId !== undefined) {
      const win = window as TurnstileWindow
      win.turnstile?.reset(turnstileWidgetId)
    }
  } catch (err: unknown) {
    const fetchErr = err as {
      data?: { message?: string }
    }
    showMailtoFallback.value = true
    serverError.value = fetchErr?.data?.message || 'No fue posible enviar tu consulta automáticamente en este momento. Puedes enviarla directamente a clopezpro@outlook.com.'
  } finally {
    isSubmitting.value = false
  }
}

function resetSuccess() {
  submitSuccess.value = false
}
</script>

<template>
  <UPageSection
    id="contacto"
    :ui="{
      container: 'py-12 sm:py-16'
    }"
  >
    <div class="rounded-2xl border border-default bg-elevated/40 p-6 sm:p-10">
      <div class="flex flex-col items-center text-center mb-8 sm:mb-10">
        <UBadge
          v-if="contactCopy.badge"
          color="primary"
          variant="soft"
          size="lg"
          :label="contactCopy.badge"
          class="mb-4"
        />
        <h2
          :id="headingId"
          class="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-highlighted text-balance max-w-2xl"
        >
          {{ contactCopy.title }}
        </h2>
        <p class="mt-3 text-sm sm:text-base text-toned max-w-2xl text-pretty leading-relaxed">
          {{ contactCopy.description }}
        </p>

        <div
          v-if="contactCopy.services.length"
          class="flex flex-wrap items-center justify-center gap-2 mt-5"
        >
          <UBadge
            v-for="(service, idx) in contactCopy.services"
            :key="idx"
            color="neutral"
            variant="soft"
            size="md"
            :label="service"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-7">
          <UForm
            ref="formRef"
            method="POST"
            action="/api/contact"
            novalidate
            :state="formState"
            :validate="validateForm"
            :validateOn="['blur', 'change']"
            :aria-labelledby="headingId"
            class="contact-form space-y-5 rounded-xl border border-default bg-default/80 p-5 sm:p-6"
            @submit="onSubmit"
            @error="onFormError"
          >
            <input
              v-model="formState.website"
              type="text"
              name="website"
              tabindex="-1"
              aria-hidden="true"
              autocomplete="off"
              class="visually-hidden"
            >

            <UFormField
              name="service"
              label="¿En qué te puedo ayudar?"
              required
            >
              <URadioGroup
                v-model="formState.service"
                name="service"
                variant="card"
                color="primary"
                :items="serviceRadioItems"
                :ui="{
                  fieldset: 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                }"
              />
            </UFormField>

            <UFormField
              name="name"
              label="Tu nombre o empresa"
              required
            >
              <UInput
                v-model="formState.name"
                name="name"
                type="text"
                autocomplete="name"
                required
                minlength="2"
                maxlength="100"
                enterkeyhint="next"
                size="lg"
                placeholder="Ej. María Paredes o Comercial Los Andes"
                class="w-full"
                @update:model-value="clearIfFixed('name')"
              />
            </UFormField>

            <UFormField
              name="contact"
              label="Tu correo o número de contacto"
              description="Indica el correo o teléfono donde prefieres que te escriba."
              required
            >
              <UInput
                v-model="formState.contact"
                name="contact"
                type="text"
                required
                minlength="5"
                maxlength="150"
                autocorrect="off"
                autocapitalize="none"
                spellcheck="false"
                enterkeyhint="next"
                size="lg"
                placeholder="Ej. maria@negocio.com o 0991234567"
                class="w-full"
                @update:model-value="clearIfFixed('contact')"
              />
            </UFormField>

            <UFormField
              name="message"
              label="Comentario"
              description="Cuéntame brevemente qué necesitas (tipo de firma electrónica, plan mensual/anual o detalle de tu proyecto)."
              required
            >
              <UTextarea
                v-model="formState.message"
                name="message"
                :rows="4"
                autoresize
                :maxrows="8"
                required
                minlength="5"
                maxlength="2000"
                enterkeyhint="done"
                size="lg"
                placeholder="Ej. Necesito firma electrónica de persona natural y cotizar Facturador mensual..."
                class="w-full"
                @update:model-value="clearIfFixed('message')"
              />
            </UFormField>

            <div
              v-if="runtimeConfig.public.turnstileSiteKey"
              ref="turnstileContainer"
              class="pt-1"
            />

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <UButton
                type="submit"
                color="primary"
                variant="solid"
                size="lg"
                :loading="isSubmitting"
                icon="i-lucide-send"
                :label="isSubmitting ? 'Enviando consulta...' : 'Enviar consulta'"
              />
              <span
                v-if="contactCopy.responseNote"
                class="text-xs text-muted"
              >
                {{ contactCopy.responseNote }}
              </span>
            </div>

            <UAlert
              v-if="submitSuccess"
              role="status"
              aria-live="polite"
              color="success"
              variant="soft"
              icon="i-lucide-circle-check"
              title="Consulta enviada"
              description="Revisaré tu mensaje y te responderé al contacto que indicaste."
            >
              <template #actions>
                <UButton
                  type="button"
                  color="neutral"
                  variant="link"
                  size="xs"
                  label="Enviar otra consulta"
                  class="px-0"
                  @click="resetSuccess"
                />
              </template>
            </UAlert>

            <UAlert
              v-if="serverError"
              role="alert"
              color="warning"
              variant="soft"
              icon="i-lucide-alert-triangle"
              title="Envío alternativo disponible"
              :description="serverError"
            >
              <template
                v-if="showMailtoFallback"
                #actions
              >
                <UButton
                  :to="mailtoHref"
                  color="primary"
                  variant="solid"
                  size="sm"
                  icon="i-lucide-mail"
                  label="Abrir en mi correo"
                />
                <UButton
                  type="button"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  icon="i-lucide-copy"
                  label="Copiar mensaje"
                  @click="copyToClipboard(composedEmailText, 'Mensaje copiado al portapapeles')"
                />
              </template>
            </UAlert>
          </UForm>
        </div>

        <aside class="lg:col-span-5 space-y-4">
          <div class="rounded-xl border border-default bg-default/80 p-5 sm:p-6 space-y-4">
            <div class="space-y-1">
              <h3 class="text-base font-semibold text-highlighted">
                Correo electrónico directo
              </h3>
              <p class="text-xs sm:text-sm text-muted leading-relaxed">
                Si prefieres escribir directamente desde tu bandeja de correo, puedes hacerlo aquí:
              </p>
            </div>

            <div class="rounded-lg border border-default bg-elevated/50 px-3.5 py-2.5 flex items-center justify-between gap-2">
              <span class="text-sm font-medium text-highlighted truncate">
                {{ globalConfig.email }}
              </span>
              <UButton
                type="button"
                color="neutral"
                variant="ghost"
                size="xs"
                icon="i-lucide-copy"
                aria-label="Copiar correo electrónico"
                @click="copyToClipboard(globalConfig.email, 'Correo copiado al portapapeles')"
              />
            </div>

            <div class="flex flex-wrap gap-2.5">
              <UButton
                :to="`mailto:${globalConfig.email}?subject=Consulta%20de%20Servicios%20%E2%80%94%20clopezpro.com`"
                color="neutral"
                variant="subtle"
                size="md"
                icon="i-lucide-mail"
                label="Escribir por correo"
              />
              <UButton
                to="https://github.com/clopezpro"
                target="_blank"
                color="neutral"
                variant="outline"
                size="md"
                icon="i-simple-icons-github"
                label="Ver GitHub"
              />
            </div>
          </div>

          <div class="rounded-xl border border-default bg-default/60 p-5 space-y-2.5 text-xs sm:text-sm text-toned">
            <div class="flex items-center gap-2 font-semibold text-highlighted">
              <UIcon
                name="i-lucide-shield-check"
                class="size-4.5 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>Respaldo Legal en Ecuador</span>
            </div>
            <p class="text-muted leading-relaxed">
              <strong class="text-highlighted font-medium">{{ globalConfig.legalName }}</strong><br>
              RUC: <strong class="text-highlighted font-medium">{{ globalConfig.ruc }}</strong><br>
              Proveedor autorizado de firmas electrónicas (ARCOTEL)<br>
              Facturador SRI — Res. {{ globalConfig.sriResolution }}
            </p>
          </div>
        </aside>
      </div>
    </div>
  </UPageSection>
</template>
