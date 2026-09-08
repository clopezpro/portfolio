<script setup lang="ts">
interface Props {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  maxOpacity?: number
}

const props = withDefaults(defineProps<Props>(), {
  squareSize: 4,
  gridGap: 8,
  flickerChance: 0.25,
  color: undefined,
  maxOpacity: 0.25
})

const colorMode = useColorMode()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const containerRef = ref<HTMLDivElement | null>(null)

const resolvedColor = computed(() => {
  if (props.color) {
    return props.color
  }
  return colorMode.value === 'dark' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.8)'
})

let animationFrameId: number | null = null
let opacities: Float32Array = new Float32Array(0)
let targetOpacities: Float32Array = new Float32Array(0)
let cols = 0
let rows = 0
let canvasWidth = 0
let canvasHeight = 0
let dpr = 1
let lastTime = 0
const targetFps = 30
const frameInterval = 1000 / targetFps

function setupGrid() {
  const canvas = canvasRef.value
  const container = containerRef.value
  if (!canvas || !container) {
    return
  }

  const rect = container.getBoundingClientRect()
  dpr = window.devicePixelRatio || 1
  canvasWidth = Math.max(1, Math.floor(rect.width))
  canvasHeight = Math.max(1, Math.floor(rect.height))

  canvas.width = Math.floor(canvasWidth * dpr)
  canvas.height = Math.floor(canvasHeight * dpr)
  canvas.style.width = `${canvasWidth}px`
  canvas.style.height = `${canvasHeight}px`

  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.scale(dpr, dpr)
  }

  const step = props.squareSize + props.gridGap
  cols = Math.ceil(canvasWidth / step)
  rows = Math.ceil(canvasHeight / step)
  const total = cols * rows

  opacities = new Float32Array(total)
  targetOpacities = new Float32Array(total)

  for (let i = 0; i < total; i++) {
    const initial = Math.random() < 0.2 ? Math.random() * props.maxOpacity : 0
    opacities[i] = initial
    targetOpacities[i] = initial
  }
}

function render(now: number) {
  animationFrameId = requestAnimationFrame(render)

  if (document.hidden) {
    return
  }

  const elapsed = now - lastTime
  if (elapsed < frameInterval) {
    return
  }
  lastTime = now - (elapsed % frameInterval)

  const canvas = canvasRef.value
  if (!canvas) {
    return
  }

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.fillStyle = resolvedColor.value

  const step = props.squareSize + props.gridGap
  const max = props.maxOpacity

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c
      let target = targetOpacities[idx] ?? 0
      let current = opacities[idx] ?? 0

      if (Math.random() < props.flickerChance * 0.08) {
        target = Math.random() < 0.35 ? Math.random() * max : 0
        targetOpacities[idx] = target
      }

      current += (target - current) * 0.15
      opacities[idx] = current

      if (current > 0.015) {
        ctx.globalAlpha = current
        ctx.fillRect(c * step, r * step, props.squareSize, props.squareSize)
      }
    }
  }
}

const handleResize = useDebounceFn(() => {
  setupGrid()
}, 150)

onMounted(() => {
  setupGrid()
  lastTime = performance.now()
  animationFrameId = requestAnimationFrame(render)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div
    ref="containerRef"
    class="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden [mask-image:radial-gradient(circle_at_center,black_30%,transparent_90%)]"
    aria-hidden="true"
  >
    <canvas
      ref="canvasRef"
      class="block h-full w-full"
    />
  </div>
</template>
