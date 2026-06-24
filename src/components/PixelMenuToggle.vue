<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle'])

const pixelSize = 5
const step = 5
const grid = 7

// Top row (/) and bottom row (\) of the = each become one diagonal of the X.
// Center squares (index 3 in each row) overlap at (3, 3).
const squares = [
  // Top row → /
  { closed: { x: 0, y: 2 }, open: { x: 6, y: 0 }, delay: 0.16 },
  { closed: { x: 1, y: 2 }, open: { x: 5, y: 1 }, delay: 0.12 },
  { closed: { x: 2, y: 2 }, open: { x: 4, y: 2 }, delay: 0.08 },
  { closed: { x: 3, y: 2 }, open: { x: 3, y: 3 }, delay: 0.04 },
  { closed: { x: 4, y: 2 }, open: { x: 2, y: 4 }, delay: 0.08 },
  { closed: { x: 5, y: 2 }, open: { x: 1, y: 5 }, delay: 0.12 },
  { closed: { x: 6, y: 2 }, open: { x: 0, y: 6 }, delay: 0.16 },
  // Bottom row → \
  { closed: { x: 0, y: 4 }, open: { x: 0, y: 0 }, delay: 0.16 },
  { closed: { x: 1, y: 4 }, open: { x: 1, y: 1 }, delay: 0.12 },
  { closed: { x: 2, y: 4 }, open: { x: 2, y: 2 }, delay: 0.08 },
  { closed: { x: 3, y: 4 }, open: { x: 3, y: 3 }, delay: 0.04 },
  { closed: { x: 4, y: 4 }, open: { x: 4, y: 4 }, delay: 0.08 },
  { closed: { x: 5, y: 4 }, open: { x: 5, y: 5 }, delay: 0.12 },
  { closed: { x: 6, y: 4 }, open: { x: 6, y: 6 }, delay: 0.16 },
]

const canvas = (grid - 1) * step + pixelSize

function rippleTier(square) {
  return Math.abs(square.closed.x - 3)
}

function squareStyle(square, open) {
  const position = open ? square.open : square.closed
  const tier = rippleTier(square)

  return {
    width: `${pixelSize}px`,
    height: `${pixelSize}px`,
    transform: `translate(${position.x * step}px, ${position.y * step}px)`,
    '--transform-delay': `${square.delay}s`,
    '--color-delay': `${tier * 90}ms`,
  }
}
</script>

<template>
  <button
    type="button"
    class="pixel-menu-toggle"
    :class="{ 'pixel-menu-toggle--open': open }"
    :aria-expanded="open"
    aria-controls="site-mobile-nav"
    aria-label="Toggle menu"
    @click="$emit('toggle')"
  >
    <span
      class="pixel-menu-canvas"
      :style="{ width: `${canvas}px`, height: `${canvas}px` }"
    >
      <span
        v-for="(square, index) in squares"
        :key="index"
        class="pixel-menu-square"
        :style="squareStyle(square, open)"
      />
    </span>
  </button>
</template>

<style scoped>
.pixel-menu-toggle {
  display: none;
  padding: var(--space-xs);
  background: transparent;
  border: none;
  cursor: pointer;
  line-height: 0;
}

.pixel-menu-canvas {
  position: relative;
  display: block;
}

.pixel-menu-square {
  --transform-delay: 0s;
  --color-delay: 0ms;
  position: absolute;
  top: 0;
  left: 0;
  background-color: var(--color-ink);
  transition:
    transform 0.45s cubic-bezier(0.34, 1.25, 0.64, 1) var(--transform-delay),
    background-color 0.15s ease var(--color-delay);
  will-change: transform, background-color;
}

.pixel-menu-toggle--open .pixel-menu-square {
  background-color: var(--color-primary);
}

@media (max-width: 768px) {
  .pixel-menu-toggle {
    display: block;
  }
}
</style>
