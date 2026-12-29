import { defineConfig } from "vite";
import { resolve } from "node:path";
const pages = ["index.html", "about.html", "work.html", "contact.html", "404.html"];
const routes = new Set(pages.map(p => "/" + p.slice(0, -5)));
function cleanRoutes() {
  const middleware = (req, res, next) => {
    const [path, query] = (req.url || "").split("?");
    const route = path.replace(/\/$/, "");
    if (routes.has(route)) req.url = route + ".html" + (query ? "?" + query : "");
    next();
  };
  return {
    name: "folders-routes",
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); }
  };
}
export default defineConfig({
  plugins: [cleanRoutes()],
  build: { rollupOptions: { input: pages.map(p => resolve(p)) } }
});
