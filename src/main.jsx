import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/noto-naskh-arabic/arabic-600.css";
import "@fontsource/manrope/latin-600.css";
import "./styles/global.css";
import "./styles/motion.css";
import "./styles/motion-mobile.css";
import "./styles/hero3d.css";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// Visible reminder: never measure performance on the dev server
if (import.meta.env.DEV) {
  const b = document.createElement("div");
  b.textContent = "وضع التطوير — لا تقيس الأداء هنا. للقياس: npm run prod ثم localhost:4173";
  b.setAttribute("style", "position:fixed;z-index:9999;top:0;left:50%;transform:translateX(-50%);background:#b3261e;color:#fff;font:600 12px/1.6 system-ui;padding:4px 14px;border-radius:0 0 10px 10px;pointer-events:none");
  document.body.appendChild(b);
}
