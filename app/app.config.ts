export default defineAppConfig({
  global: {
    picture: {
      dark: 'https://res.cloudinary.com/facturador/image/upload/v1780706048/profolio/dark-christian-lopez_imbrls.webp',
      light: 'https://res.cloudinary.com/facturador/image/upload/v1780706047/profolio/light-christian-lopez_gwsfu0.webp',
      alt: 'Christian Manuel López Camacho — Perfil'
    },
    legalName: 'Christian Manuel López Camacho',
    ruc: '0931048003001',
    location: 'Ecuador',
    signaturePartner: 'Entidad certificadora acreditada por ARCOTEL',
    sriResolution: 'No. NAC-DGERCGC26-00000027',
    email: 'clopezpro@outlook.com',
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
    credits: `© ${new Date().getFullYear()} Christian Manuel López Camacho • RUC 0931048003001 • Ecuador`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/clopezpro',
      'target': '_blank',
      'aria-label': 'Christian López en GitHub'
    }, {
      'icon': 'i-simple-icons-x',
      'to': 'https://x.com/dev_clopez',
      'target': '_blank',
      'aria-label': 'Christian López en X'
    }, {
      'icon': 'i-lucide-mail',
      'to': 'mailto:clopezpro@outlook.com?subject=Consulta%20desde%20clopezpro.com',
      'aria-label': 'Enviar correo a Christian López'
    }]
  }
})
