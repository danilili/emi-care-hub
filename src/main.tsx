import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("/sw.js");
    } catch (e) {
      console.warn("SW registration failed:", e);
    }
  }
}

async function bootstrap() {
  // Register SW early so Lighthouse detects it
  registerServiceWorker();
  createRoot(document.getElementById("root")!).render(<App />);
}

void bootstrap();
