import { writeFileSync } from "node:fs";
import registry from "../registry.json";

type CssRules = { [selector: string]: string | CssRules };

function renderCss(rules: CssRules, indent = ""): string {
  return Object.entries(rules)
    .map(([key, value]) => {
      if (typeof value === "string") return `${indent}${key}: ${value};\n`;
      if (key.startsWith("@import ")) return `${indent}${key};\n`;
      return `${indent}${key} {\n${renderCss(value, indent + "  ")}${indent}}\n`;
    })
    .join("");
}

const theme = registry.items.find((item) => item.name === "geb-theme");
const field = registry.items.find((item) => item.name === "shake-field");
if (!theme?.cssVars || !theme.css || !field?.css) {
  throw new Error("The docs require the geb-theme and shake-field registry items.");
}

const variables = (tokens: Record<string, string>) =>
  Object.fromEntries(Object.entries(tokens).map(([key, value]) => [`--${key}`, value]));

const imports = Object.fromEntries(
  Object.entries(theme.css).filter(([key]) => key.startsWith("@import ")),
);
const styles = Object.fromEntries(
  Object.entries(theme.css).filter(([key]) => !key.startsWith("@import ")),
);

writeFileSync(
  new URL("../app/registry.generated.css", import.meta.url),
  renderCss(imports) +
    renderCss({
      "@theme": variables(theme.cssVars.theme),
      ":root": variables(theme.cssVars.light),
      ".dark": variables(theme.cssVars.dark),
    }) +
    renderCss(styles) +
    renderCss(Object.fromEntries(Object.entries(field.css))),
);
