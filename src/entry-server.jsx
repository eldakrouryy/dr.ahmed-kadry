import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
import { HeadProvider, renderHead } from "./lib/head.jsx";

export function render(url) {
  const store = {};
  const html = renderToString(
    <HeadProvider store={store}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </HeadProvider>
  );
  return { html, head: renderHead(store) };
}
export { ROUTES } from "./routes.js";
