import DefaultTheme from "vitepress/theme";
import { h } from "vue";
import AnalyticsConsent from "./AnalyticsConsent.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "layout-bottom": () => h(AnalyticsConsent),
    }),
};
