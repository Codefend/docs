<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute, withBase } from "vitepress";
import { createAnalytics } from "./analytics.mjs";

const route = useRoute();
const available = ref(false);
const showChoice = ref(false);
let analytics;

onMounted(() => {
  analytics = createAnalytics({
    measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID,
    production: import.meta.env.PROD,
    browser: window,
  });
  available.value = analytics.enabled;
  showChoice.value = analytics.enabled && analytics.choice() === null;
  analytics.start();
});

watch(
  () => route.path,
  async () => {
    await nextTick();
    analytics?.pageView();
  },
  { flush: "post" },
);

onBeforeUnmount(() => analytics?.dispose());

function choose(accepted) {
  showChoice.value = false;
  analytics.choose(accepted);
}
</script>

<template>
  <div class="analytics-footer">
    <a :href="withBase('/privacy')">Privacy</a>
    <button v-if="available" type="button" @click="showChoice = true">
      Analytics settings
    </button>
  </div>
  <section
    v-if="showChoice"
    class="analytics-consent"
    aria-labelledby="analytics-heading"
  >
    <h2 id="analytics-heading">Help improve these docs</h2>
    <p>
      Allow Google Analytics cookies to measure page visits and clicks on external links?
      <a :href="withBase('/privacy')">Privacy details</a>
    </p>
    <div class="analytics-actions">
      <button type="button" @click="choose(true)">Accept analytics</button>
      <button type="button" @click="choose(false)">Reject analytics</button>
    </div>
  </section>
</template>

<style scoped>
.analytics-footer {
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 20px 24px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.analytics-footer a,
.analytics-footer button,
.analytics-consent a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.analytics-consent {
  position: fixed;
  bottom: 16px;
  left: 16px;
  z-index: 100;
  width: min(480px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  overflow: auto;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: var(--vp-shadow-3);
  font-size: 14px;
  line-height: 1.6;
}
.analytics-consent h2 {
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
}
.analytics-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
}
.analytics-actions button {
  padding: 8px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-default-soft);
  font-weight: 600;
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
</style>
