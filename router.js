const routes = [];
export const route = (pattern, handler) => routes.push({ pattern, handler });

export function start(render) {
  const run = () => {
    const path = location.hash.slice(1) || "/";
    for (const { pattern, handler } of routes) {
      const m = path.match(pattern);
      if (m) { render(handler(...m.slice(1))); return; }
    }
    render(`<section class="page"><h1>Page not found</h1><p><a href="#/">Back to the shop</a></p></section>`);
  };
  addEventListener("hashchange", run);
  run();
}
