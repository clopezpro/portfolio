<script setup lang="ts">
type Fn = () => void

interface Props {
  color?: string
  len?: number
  minBranch?: number
}

const props = withDefaults(defineProps<Props>(), {
  color: undefined,
  len: 6,
  minBranch: 30
})

const colorMode = useColorMode()
const route = useRoute()
const el = ref<HTMLCanvasElement | null>(null)
const size = reactive(useWindowSize())
const stopped = ref(false)

const r180 = Math.PI
const r90 = Math.PI / 2
const r15 = Math.PI / 12
const { random } = Math

const strokeColor = computed(() => {
  if (props.color) {
    return props.color
  }
  return colorMode.value === 'dark' ? 'rgba(163, 163, 163, 0.16)' : 'rgba(107, 114, 128, 0.25)'
})

function initCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return null
  }
  const dpr = window.devicePixelRatio || 1
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  canvas.width = Math.floor(dpr * width)
  canvas.height = Math.floor(dpr * height)
  ctx.scale(dpr, dpr)
  return ctx
}

function polar2cart(x = 0, y = 0, r = 0, theta = 0): [number, number] {
  const dx = r * Math.cos(theta)
  const dy = r * Math.sin(theta)
  return [x + dx, y + dy]
}

let startFn: Fn = () => {}
let cleanupRaf: (() => void) | null = null

onMounted(() => {
  const canvas = el.value
  if (!canvas) {
    return
  }

  let ctx = initCanvas(canvas, size.width, size.height)
  if (!ctx) {
    return
  }

  let steps: Fn[] = []
  let prevSteps: Fn[] = []

  const step = (x: number, y: number, rad: number, counter: { value: number } = { value: 0 }) => {
    if (!ctx) {
      return
    }

    const branchLength = random() * props.len
    counter.value += 1
    const [nx, ny] = polar2cart(x, y, branchLength, rad)

    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(nx, ny)
    ctx.stroke()

    const rad1 = rad + random() * r15
    const rad2 = rad - random() * r15

    if (nx < -100 || nx > size.width + 100 || ny < -100 || ny > size.height + 100) {
      return
    }

    const rate = counter.value <= props.minBranch ? 0.8 : 0.5

    if (random() < rate) {
      steps.push(() => step(nx, ny, rad1, counter))
    }
    if (random() < rate) {
      steps.push(() => step(nx, ny, rad2, counter))
    }
  }

  let lastTime = performance.now()
  const interval = 1000 / 40 // 40fps

  let controls: ReturnType<typeof useRafFn> | null = null

  const frame = () => {
    if (performance.now() - lastTime < interval) {
      return
    }
    prevSteps = steps
    steps = []
    lastTime = performance.now()

    if (!prevSteps.length) {
      controls?.pause()
      stopped.value = true
      return
    }

    prevSteps.forEach((i) => {
      if (random() < 0.5) {
        steps.push(i)
      } else {
        i()
      }
    })
  }

  controls = useRafFn(frame, { immediate: false })
  cleanupRaf = () => controls?.pause()

  const randomMiddle = () => random() * 0.6 + 0.2

  startFn = () => {
    controls?.pause()
    ctx = initCanvas(canvas, size.width, size.height)
    if (!ctx) {
      return
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.lineWidth = 1
    ctx.strokeStyle = strokeColor.value

    prevSteps = []
    steps = [
      () => step(randomMiddle() * size.width, -5, r90),
      () => step(randomMiddle() * size.width, size.height + 5, -r90),
      () => step(-5, randomMiddle() * size.height, 0),
      () => step(size.width + 5, randomMiddle() * size.height, r180)
    ]

    if (size.width < 500) {
      steps = steps.slice(0, 2)
    }

    controls?.resume()
    stopped.value = false
  }

  startFn()
})

const handleResize = useDebounceFn(() => {
  startFn()
}, 300)

watch(() => [size.width, size.height], () => {
  handleResize()
})

/* watch(() => route.path, () => {
  startFn()
}) */

watch(() => colorMode.value, () => {
  startFn()
})

onUnmounted(() => {
  if (cleanupRaf) {
    cleanupRaf()
  }
})
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden print:hidden [mask-image:radial-gradient(circle,transparent_25%,black_80%)]"
    aria-hidden="true"
  >
    <canvas
      ref="el"
      width="400"
      height="400"
      class="block h-full w-full"
    />
  </div>
</template>
