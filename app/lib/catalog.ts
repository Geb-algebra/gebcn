import registry from "../../registry.json";

export const items = registry.items;
export const repository = registry.homepage;
const address = new URL(repository).pathname.slice(1);

export function installCommand(name: string) {
  return `bunx shadcn@latest add ${address}/${name}`;
}
