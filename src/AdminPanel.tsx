import "./AdminPanel.css";

export default function AdminPanel() {
  return (
    <main className="nw-admin-access">
      <a className="nw-admin-brand" href="/" aria-label="Return to New Wave home">NEW <i>WAVE</i></a>
      <section className="nw-admin-card" aria-labelledby="admin-title">
        <p className="nw-admin-eyebrow">NEW WAVE STUDIO</p>
        <h1 id="admin-title">Admin sign-in</h1>
        <p>Open the Studio to manage New Wave content with your authorized Sanity account.</p>
        <a className="nw-admin-continue" href="/studio">Open Sanity Studio <span aria-hidden="true">↗</span></a>
        <p className="nw-admin-help">First visit may ask the project owner to register this Studio with Sanity. After setup, sign in with an authorized Sanity account. Passwords are managed by Sanity.</p>
      </section>
      <a className="nw-admin-return" href="/">← Back to the website</a>
    </main>
  );
}
