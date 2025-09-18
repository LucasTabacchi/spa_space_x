
import { Layout } from "../templates/Layout.js";
import { HomePage } from "../pages/Home.js";
import { AboutPage } from "../pages/About.js";
import { LaunchPage } from "../pages/Launch.js";
import { NotFoundPage } from "../pages/NotFound.js";
import { mount, el } from "../utils/dom.js";

const routes = {
  "/": HomePage,
  "/about": AboutPage,
};

function matchRoute(path) {
  if (routes[path]) return routes[path];
  // dynamic: /launch/:id
  if (path.startsWith("/launch/")) return LaunchPage;
  return NotFoundPage;
}

function resolveRoute() {
  const path = window.location.hash.slice(1).toLowerCase() || "/";
  const component = matchRoute(path);
  const html = Layout(component({ path }));
  mount(html, el("#app"));
}

export function startRouter() {
  window.addEventListener("hashchange", resolveRoute);
  window.addEventListener("load", resolveRoute);
  resolveRoute();
}
