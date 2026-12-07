import type { ContactServiceId } from '#shared/types/contact'

export type { ContactServiceId }

export function useContactIntent() {
  const selectedService = useState<ContactServiceId>('contact-service-intent', () => 'firma')

  function selectService(service: ContactServiceId) {
    selectedService.value = service
  }

  async function goToContact(service?: ContactServiceId) {
    if (service) {
      selectedService.value = service
    }

    if (import.meta.client) {
      const target = document.getElementById('contacto')
      if (target) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
        return
      }
    }

    const query = service ? { servicio: service } : undefined
    await navigateTo({ path: '/', query, hash: '#contacto' })
  }

  return {
    selectedService,
    selectService,
    goToContact
  }
}
