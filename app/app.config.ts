const primarySoftSurface = 'bg-primary-400/20 text-primary-800 dark:bg-primary-400/15 dark:text-primary-400'
const primarySoftHover = 'hover:bg-primary-400/30 active:bg-primary-400/30 dark:hover:bg-primary-400/25 dark:active:bg-primary-400/25'
const primarySoftDisabled = 'disabled:bg-primary-400/20 aria-disabled:bg-primary-400/20 dark:disabled:bg-primary-400/15 dark:aria-disabled:bg-primary-400/15'
const primarySubtleRing = 'ring ring-inset ring-primary-500/35 dark:ring-primary-400/30'
const primaryOutlineRing = 'ring ring-inset ring-primary-600/50 dark:ring-primary/50'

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
    button: {
      compoundVariants: [
        {
          color: 'primary',
          variant: 'solid',
          class: 'bg-primary-400 text-neutral-950 hover:bg-primary-500 active:bg-primary-500 dark:hover:bg-primary-300 dark:active:bg-primary-300 disabled:bg-primary-400 aria-disabled:bg-primary-400 outline-primary/25 focus-visible:outline-3'
        },
        {
          color: 'primary',
          variant: 'outline',
          class: `${primaryOutlineRing} text-primary hover:bg-primary-400/15 active:bg-primary-400/15 dark:hover:bg-primary/10 dark:active:bg-primary/10 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent outline-primary/25 focus-visible:outline-3 focus-visible:ring-primary`
        },
        {
          color: 'primary',
          variant: 'soft',
          class: `${primarySoftSurface} ${primarySoftHover} ${primarySoftDisabled} outline-primary/25 focus-visible:outline-3`
        },
        {
          color: 'primary',
          variant: 'subtle',
          class: `${primarySoftSurface} ${primarySubtleRing} ${primarySoftHover} ${primarySoftDisabled} outline-primary/25 focus-visible:outline-3 focus-visible:ring-primary`
        },
        {
          color: 'primary',
          variant: 'ghost',
          class: 'text-primary hover:bg-primary-400/15 active:bg-primary-400/15 dark:hover:bg-primary/10 dark:active:bg-primary/10 outline-primary/25 focus-visible:outline-3 disabled:bg-transparent aria-disabled:bg-transparent dark:disabled:bg-transparent dark:aria-disabled:bg-transparent'
        }
      ]
    },
    badge: {
      compoundVariants: [
        {
          color: 'primary',
          variant: 'solid',
          class: 'bg-primary-400 text-neutral-950'
        },
        {
          color: 'primary',
          variant: 'outline',
          class: `text-primary ${primaryOutlineRing}`
        },
        {
          color: 'primary',
          variant: 'soft',
          class: primarySoftSurface
        },
        {
          color: 'primary',
          variant: 'subtle',
          class: `${primarySoftSurface} ${primarySubtleRing}`
        }
      ]
    },
    tabs: {
      compoundVariants: [
        {
          color: 'primary',
          variant: 'pill',
          class: {
            indicator: 'bg-primary-400',
            trigger: [
              'data-[state=active]:text-neutral-950 outline-primary/25 focus-visible:outline-3',
              'in-[[data-slot=list]:not(:has([data-slot=indicator]))]:data-[state=active]:before:bg-primary-400'
            ]
          }
        }
      ]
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
