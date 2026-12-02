export default defineAppConfig({
  global: {
    picture: {
      dark: 'https://res.cloudinary.com/facturador/image/upload/v1780706048/profolio/dark-christian-lopez_imbrls.webp',
      light: 'https://res.cloudinary.com/facturador/image/upload/v1780706047/profolio/light-christian-lopez_gwsfu0.webp',
      alt: 'Christian Lopez Perfil'
    },
    meetingLink: 'https://cal.com/clopezpro',
    email: 'clopezpro@outlook.com',
    whatsapp: '59361255848',
    available: true
  },
  ui: {
    colors: {
      primary: 'green',
      neutral: 'zinc'
    },
    pageHero: {
      slots: {
        container: 'py-8 sm:py-12 lg:py-16',
        title: 'mx-auto max-w-3xl lg:max-w-4xl text-balance text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight',
        description: 'mt-3 text-base sm:text-lg mx-auto max-w-2xl text-pretty text-muted leading-relaxed'
      }
    }
  },
  footer: {
    credits: `Con Nuxt UI • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-discord',
      'to': 'https://discord.com/users/736446207446089748',
      'target': '_blank',
      'aria-label': 'Christian Lopez en Discord'
    }, {
      'icon': 'i-simple-icons-x',
      'to': 'https://x.com/dev_clopez',
      'target': '_blank',
      'aria-label': 'Christian Lopez en X'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/clopezpro',
      'target': '_blank',
      'aria-label': 'Christian Lopez en GitHub'
    }]
  }
})
