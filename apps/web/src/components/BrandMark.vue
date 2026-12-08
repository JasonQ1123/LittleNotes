<template>
  <svg
    class="brand-mark brand-image"
    viewBox="0 0 48 48"
    width="40"
    height="40"
    fill="none"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="40" height="40" rx="14" fill="var(--primary-soft)" />
    <path
      d="M14 13a3 3 0 0 1 3-3h10.5L35 17.5V35a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V13Z"
      fill="var(--surface)"
      stroke="var(--primary-border)"
      stroke-width="1.5"
    />
    <path d="M27.5 10V15.5a2 2 0 0 0 2 2H35" fill="var(--primary-border)" />
    <path
      d="M24 27.6c-2.6-1.9-4.5-3.4-4.5-5.3a2.6 2.6 0 0 1 4.5-1.8 2.6 2.6 0 0 1 4.5 1.8c0 1.9-1.9 3.4-4.5 5.3Z"
      fill="var(--primary-tint)"
    />
    <rect x="19" y="31" width="10" height="2.4" rx="1.2" fill="var(--accent-tint)" />
  </svg>
</template>

<style scoped>
svg.brand-image {
  display: block;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}
</style>
