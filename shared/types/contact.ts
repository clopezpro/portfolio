export type ContactServiceId = 'firma' | 'facturador' | 'freelance' | 'otro'

export interface ContactFormData {
  name: string
  contact: string
  service: ContactServiceId
  message: string
  website?: string
}

export interface ContactValidationError {
  name: 'name' | 'contact' | 'service' | 'message'
  message: string
}
