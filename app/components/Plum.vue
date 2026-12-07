<script setup lang="ts">
interface Props {
  color?: string
  len?: number
  minBranch?: number
}

interface BranchCounter {
  value: number
}

interface BranchNode {
  x: number
  y: number
  rad: number
  counter: BranchCounter
}

const props = withDefaults(defineProps<Props>(), {
  color: undefined,
  len: 6,
  minBranch: 30
})

const STEP_MS = 4.5
const MAX_SUBSTEPS_PER_FRAME = 6
const MAX_TOTAL_SEGMENTS = 22000
const MAX_ACTIVE_QUEUE = 1200
const MOBILE_HEIGHT_JITTER_PX = 120

const colorMode = useColorMode()
const preferredReducedMotion = usePreferredReducedMotion()
const el = ref<HTMLCanvasElement | null>(null)
const size = reactive(useWindowSize())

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

function createInitialRoots(width: number, height: number): BranchNode[] {
  const randomMiddle = () => random() * 0.6 + 0.2
  const roots: BranchNode[] = [
    { x: randomMiddle() * width, y: -5, rad: r90, counter: { value: 0 } },
    { x: randomMiddle() * width, y: height + 5, rad: -r90, counter: { value: 0 } },
    { x: -5, y: randomMiddle() * height, rad: 0, counter: { value: 0 } },
    { x: width + 5, y: randomMiddle() * height, rad: r180, counter: { value: 0 } }
  ]

  return width < 500 ? roots.slice(0, 2) : roots
}

let startFn: () => void = () => {}
let cleanupRaf: (() => void) | null = null
let lastRenderedWidth = 0
let lastRenderedHeight = 0

onMounted(() => {
  const canvas = el.value
  if (!canvas) {
    return
  }

  let ctx: CanvasRenderingContext2D | null = null
  let queue: BranchNode[] = []
  let totalSegments = 0
  let accumulator = STEP_MS

  const advanceStep = (activeCtx: CanvasRenderingContext2D, current: BranchNode[]): BranchNode[] => {
    const next: BranchNode[] = []

    for (let i = 0; i < current.length; i++) {
      const node = current[i]!

      if (next.length < MAX_ACTIVE_QUEUE && random() < 0.18 && current.length > 4) {
        next.push(node)
        continue
      }

      if (totalSegments >= MAX_TOTAL_SEGMENTS) {
        return []
      }

      node.counter.value += 1
      totalSegments += 1

      const branchLength = random() * props.len
      const nx = node.x + branchLength * Math.cos(node.rad)
      const ny = node.y + branchLength * Math.sin(node.rad)

      activeCtx.moveTo(node.x, node.y)
      activeCtx.lineTo(nx, ny)

      if (nx < -100 || nx > size.width + 100 || ny < -100 || ny > size.height + 100) {
        continue
      }

      const rate = node.counter.value <= props.minBranch ? 0.8 : 0.5
      const spawnLeft = random() < rate
      const spawnRight = random() < rate

      if (spawnLeft && next.length < MAX_ACTIVE_QUEUE) {
        next.push({ x: nx, y: ny, rad: node.rad + random() * r15, counter: node.counter })
      }
      if (spawnRight && next.length < MAX_ACTIVE_QUEUE) {
        next.push({ x: nx, y: ny, rad: node.rad - random() * r15, counter: node.counter })
      }
      if (!spawnLeft && !spawnRight && node.counter.value <= 3 && next.length < MAX_ACTIVE_QUEUE) {
        next.push({ x: nx, y: ny, rad: node.rad + (random() - 0.5) * r15, counter: node.counter })
      }
    }

    return next
  }

  const controls = useRafFn(({ delta }) => {
    if (!ctx || !queue.length) {
      controls.pause()
      return
    }

    accumulator += Math.min(delta, 100)
    const substeps = Math.min(MAX_SUBSTEPS_PER_FRAME, Math.floor(accumulator / STEP_MS))
    if (substeps <= 0) {
      return
    }
    accumulator -= substeps * STEP_MS

    ctx.beginPath()
    for (let s = 0; s < substeps && queue.length; s++) {
      queue = advanceStep(ctx, queue)
    }
    ctx.stroke()

    if (!queue.length || totalSegments >= MAX_TOTAL_SEGMENTS) {
      controls.pause()
    }
  }, { immediate: false })

  cleanupRaf = () => controls.pause()

  startFn = () => {
    controls.pause()
    lastRenderedWidth = size.width
    lastRenderedHeight = size.height

    ctx = initCanvas(canvas, size.width, size.height)
    if (!ctx) {
      return
    }

    ctx.clearRect(0, 0, size.width, size.height)
    ctx.lineWidth = 1
    ctx.strokeStyle = strokeColor.value

    queue = createInitialRoots(size.width, size.height)
    totalSegments = 0
    accumulator = STEP_MS

    if (preferredReducedMotion.value === 'reduce') {
      ctx.beginPath()
      while (queue.length) {
        queue = advanceStep(ctx, queue)
      }
      ctx.stroke()
      return
    }

    controls.resume()
  }

  startFn()
})

const handleResize = useDebounceFn(() => {
  startFn()
}, 300)

watch([() => size.width, () => size.height], ([nextWidth, nextHeight]) => {
  const widthChanged = nextWidth !== lastRenderedWidth
  const heightChangedSignificantly = Math.abs(nextHeight - lastRenderedHeight) > MOBILE_HEIGHT_JITTER_PX
  if (widthChanged || heightChangedSignificantly) {
    handleResize()
  }
})

watch([() => colorMode.value, () => preferredReducedMotion.value], () => {
  startFn()
})

onUnmounted(() => {
  cleanupRaf?.()
})
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden print:hidden mask-[radial-gradient(circle,transparent_25%,black_80%)]"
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
