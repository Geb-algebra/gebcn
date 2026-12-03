import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("docs/:name", "routes/item.tsx"),
] satisfies RouteConfig;
