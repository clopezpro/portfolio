<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

interface Props {
  title?: string
  description?: string
  avatar?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Hola, soy Christian López, desarrollador de sistemas en Ecuador',
  description: 'Proveedor autorizado de Firmas Electrónicas (RUC 0931048003001), autor y único distribuidor de Facturador ERP y desarrollador freelance.',
  avatar: '/dark-profile.png'
})
</script>

<template>
  <div
    class="w-full h-full flex flex-col items-center justify-between bg-neutral-950 text-white relative overflow-hidden"
    style="font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #09090b; padding: 42px 64px 36px 64px;"
    data-theme="dark"
  >
    <!-- Background subtle radial glow -->
    <div
      class="absolute inset-0"
      style="background-image: radial-gradient(circle at 50% 28%, rgba(34, 197, 94, 0.09) 0%, rgba(9, 9, 11, 0) 70%);"
    />

    <!-- Decorative Plum branches (Left) -->
    <svg
      class="absolute -left-12 top-0 h-full w-[460px] opacity-25"
      viewBox="0 0 460 630"
      fill="none"
      stroke="#71717a"
      stroke-width="1.5"
      stroke-linecap="round"
    >
      <path d="M-20,180 Q60,190 120,230 T220,260 T310,240 M120,230 Q170,180 230,170 T320,140 M170,180 Q210,130 260,110 M220,260 Q260,310 320,330 T400,340 M260,310 Q280,360 330,380 M-20,420 Q70,410 150,380 T260,390 T350,420 M150,380 Q200,340 270,330 M70,410 Q120,470 190,490 T280,530" />
    </svg>

    <!-- Decorative Plum branches (Right) -->
    <svg
      class="absolute -right-12 top-0 h-full w-[460px] opacity-25"
      viewBox="0 0 460 630"
      fill="none"
      stroke="#71717a"
      stroke-width="1.5"
      stroke-linecap="round"
    >
      <path d="M480,150 Q400,170 340,220 T240,250 T150,230 M340,220 Q290,170 230,160 T140,130 M290,170 Q250,120 200,100 M240,250 Q200,300 140,320 T60,330 M200,300 Q180,350 130,370 M480,440 Q390,420 310,390 T200,400 T110,430 M310,390 Q260,350 190,340 M390,420 Q340,480 270,500 T180,540" />
    </svg>

    <!-- Top Navigation Pill -->
    <div
      class="flex items-center gap-6 px-6 py-2.5 rounded-full border border-neutral-800 bg-neutral-900/90 text-[18px]"
    >
      <svg
        class="size-6 rounded-md"
        viewBox="0 0 512 512"
      >
        <rect
          width="512"
          height="512"
          rx="124"
          fill="#0b1120"
          stroke="#00DC82"
          stroke-width="12"
        />
        <path
          d="M 213 155 L 118 256 L 213 357"
          fill="none"
          stroke="#F8FAFC"
          stroke-width="52"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M 288 155 L 288 357 L 394 357"
          fill="none"
          stroke="#00DC82"
          stroke-width="52"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <span class="text-white font-semibold">Inicio</span>
      <span class="text-neutral-400 font-normal">Firmas</span>
      <span class="text-neutral-400 font-normal">Facturador ERP</span>
      <span class="text-neutral-400 font-normal">Freelance</span>
      <span class="text-neutral-400 font-normal">Contacto</span>
    </div>

    <!-- Center Hero Section -->
    <div class="flex flex-col items-center justify-center text-center max-w-[1000px]">
      <!-- Avatar -->
      <div
        class="size-20 rounded-full overflow-hidden border-2 border-neutral-700/80 mb-4 p-0.5 bg-neutral-900"
      >
        <img
          :src="avatar"
          alt="Christian López"
          class="size-full rounded-full"
          style="object-fit: cover;"
        >
      </div>

      <!-- Title -->
      <h1
        class="text-[42px] font-extrabold text-white text-center tracking-tight leading-[1.12] m-0 max-w-[920px]"
      >
        {{ title }}
      </h1>

      <!-- Description -->
      <p
        class="text-[20px] text-neutral-400 text-center leading-relaxed max-w-[840px] mt-3 mb-5"
        style="line-height: 1.4;"
      >
        {{ description }}
      </p>

      <!-- Action Badges -->
      <div class="flex items-center justify-center gap-3.5">
        <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-neutral-950 font-bold text-[16px]">
          <span>RUC 0931048003001</span>
        </div>

        <div class="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-neutral-900/90 border border-neutral-800 text-[16px] font-medium text-emerald-400">
          <span class="size-2.5 rounded-full bg-emerald-400" />
          <span>Firmas &amp; Facturador ERP</span>
        </div>

        <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-950/70 border border-emerald-500/50 text-[16px] font-semibold text-emerald-300">
          <span>Desarrollo Freelance</span>
        </div>
      </div>
    </div>

    <!-- Bottom Social & Brand Bar -->
    <div class="flex items-center justify-between w-full max-w-[920px] pt-3.5 border-t border-neutral-800/80">
      <!-- Social Icons -->
      <div class="flex items-center gap-5">
        <!-- X / Twitter -->
        <svg
          class="size-4 text-neutral-400"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
        <!-- GitHub -->
        <svg
          class="size-5 text-neutral-400"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      </div>

      <!-- Domain -->
      <div class="flex items-center gap-2">
        <span class="text-[16px] font-medium text-neutral-400">clopezpro.com • Ecuador</span>
      </div>
    </div>
  </div>
</template>
