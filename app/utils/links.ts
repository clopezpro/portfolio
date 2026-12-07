import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Inicio',
  icon: 'i-lucide-home',
  to: '/'
}, {
  label: 'Firmas',
  icon: 'i-lucide-signature',
  to: '/firma-electronica-ecuador'
}, {
  label: 'Facturador ERP',
  icon: 'i-lucide-receipt',
  to: '/facturador'
}, {
  label: 'Freelance',
  icon: 'i-lucide-code-2',
  to: '/desarrollo-freelance'
}, {
  label: 'Proyectos',
  icon: 'i-lucide-folder',
  to: '/projects'
}, {
  label: 'Contacto',
  icon: 'i-lucide-mail',
  to: '/#contacto'
}]

export const searchLinks: NavigationMenuItem[] = [
  ...navLinks,
  {
    label: 'Blog',
    icon: 'i-lucide-file-text',
    to: '/blog'
  },
  {
    label: 'Sobre mí',
    icon: 'i-lucide-user',
    to: '/about'
  }
]
