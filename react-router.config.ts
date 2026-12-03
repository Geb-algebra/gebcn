import type { Config } from "@react-router/dev/config";
import registry from "./registry.json";

export default {
  ssr: false,
  prerender: ["/", ...registry.items.map(({ name }) => `/docs/${name}`)],
} satisfies Config;
