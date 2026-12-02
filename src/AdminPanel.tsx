import { useEffect } from "react";

/** Keep old /admin bookmarks working while using Sanity's real sign-in flow. */
export default function AdminPanel() {
  useEffect(() => {
    window.location.replace(`/studio${window.location.search}${window.location.hash}`);
  }, []);

  return (
    <main
      aria-live="polite"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#fff4dc",
        color: "#063e68",
        fontFamily: '"DM Sans", sans-serif',
      }}
    >
      Opening the New Wave sign-in…
    </main>
  );
}
