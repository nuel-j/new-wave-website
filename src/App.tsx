import { lazy, Suspense, useEffect, useState } from "react";
import { NewWaveMultiPagePrototype } from "../prototype/components/generated/NewWaveMultiPagePrototype";
import { loadSiteContent, type SiteContent } from "./sanityContent";
import AdminPanel from "./AdminPanel";

const StudioPage = lazy(() => import("./StudioPage"));

export default function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const [content, setContent] = useState<SiteContent>();

  useEffect(() => {
    if (path.startsWith("/studio") || path.startsWith("/admin")) return;

    let active = true;
    const refresh = () => {
      loadSiteContent()
        .then((next) => {
          if (active) setContent(next);
        })
        .catch((error: unknown) => {
          console.error("New Wave content could not be loaded from Sanity.", error);
        });
    };

    refresh();
    const interval = window.setInterval(refresh, 60_000);
    window.addEventListener("focus", refresh);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, [path]);

  if (path === "/studio" || path.startsWith("/studio/")) {
    return <Suspense fallback={<main style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>Opening New Wave Studio…</main>}><StudioPage /></Suspense>;
  }
  if (path === "/admin" || path.startsWith("/admin/")) return <AdminPanel />;
  return <NewWaveMultiPagePrototype content={content} />;
}
