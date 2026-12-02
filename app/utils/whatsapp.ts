export function getWhatsAppUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, '')
  const base = `https://wa.me/${digits}`
  if (!message) {
    return base
  }
  return `${base}?text=${encodeURIComponent(message)}`
}

export function resolveActionLink<T extends { to?: string, whatsappMessage?: string }>(
  link: T,
  whatsappPhone: string
): Omit<T, 'whatsappMessage'> {
  const { whatsappMessage, ...rest } = link
  return {
    ...rest,
    to: whatsappMessage ? getWhatsAppUrl(whatsappPhone, whatsappMessage) : rest.to
  }
}
