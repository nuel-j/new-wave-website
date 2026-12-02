import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { pageFromPath, pagePaths, pages, type Page } from "../../../src/siteRoutes";
import type { SiteContent } from "../../../src/sanityContent";
import "./NewWaveMultiPagePrototype.css";

type Expression = "idle" | "talking" | "thinking" | "pointing";

const expressions: Record<Expression, string> = {
  idle: "https://yourimageshare.com/ib/OC7y4tBxtN.png",
  thinking: "https://yourimageshare.com/ib/hpwpo1bH2a.png",
  talking: "https://yourimageshare.com/ib/wejYmdziST.png",
  pointing: "https://yourimageshare.com/ib/QszUb92jtd.png",
};
const tips: Record<Page, string> = {
  Home: "Hey! Welcome to New Wave. A little more ocean, a little less ordinary.",
  Shop: "Take your time. Find something that feels like you.",
  Events: "Good people, good places. This is where we'll meet.",
  "Sound/Music": "Set the mood. Find your next favourite sound.",
  Artists: "Meet the people and ideas moving culture forward.",
  About: "A coastal state of mind: relaxed, curious and open to everybody.",
  "New Wave": "You're in the New Wave edit. Explore Editorial, Photography, Interviews and Culture.",
};
const copy: Record<Page, { eyebrow: string; title: string; description: string }> = {
  Home: { eyebrow: "A LIVING COASTAL CLUB", title: "Catch a different wave.", description: "A place for good energy, new ideas, sound, style and the people who bring it all to life." },
  Shop: { eyebrow: "THE NEW WAVE STORE", title: "Wear the feeling.", description: "Easy pieces, thoughtful details and everyday favourites. Get a first look at the world of New Wave." },
  Events: { eyebrow: "MEET US OUT THERE", title: "Good people. Good times.", description: "Gatherings, sessions and nights worth remembering. Find your people and make a little room for a new story." },
  "Sound/Music": { eyebrow: "PRESS PLAY", title: "Find your frequency.", description: "Sounds for slow mornings, long rides and nights that take their time. A soundtrack for wherever the day goes." },
  Artists: { eyebrow: "PEOPLE MAKE THE WAVE", title: "Meet the makers.", description: "Artists, selectors, photographers and independent minds. The people are the culture." },
  About: { eyebrow: "A STATE OF MIND", title: "Leave room to feel good.", description: "New Wave is a lifestyle and culture space built around curiosity, creativity and a little coastal freedom." },
  "New Wave": { eyebrow: "THE CULTURE EDIT", title: "Stories in motion.", description: "A closer look at the ideas, images, voices and culture shaping the New Wave universe." },
};
const subsections = ["Editorial", "Photography", "Interviews", "Culture"];

function formatPrice(price: number, currency?: string) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency: currency || "NGN" }).format(price);
  } catch {
    return `${currency || "NGN"} ${price}`;
  }
}

function streamName(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host.includes("spotify")) return "Spotify";
    if (host.includes("apple")) return "Apple Music";
    if (host.includes("youtube")) return "YouTube";
    return "Listen";
  } catch {
    return "Listen";
  }
}

export const NewWaveMultiPagePrototype = ({ content }: { content?: SiteContent }) => {
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [subsection, setSubsection] = useState("Editorial");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [expression, setExpression] = useState<Expression>("idle");
  const [message, setMessage] = useState(tips.Home);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncPage = () => {
      setPage(pageFromPath(window.location.pathname));
      setMenuOpen(false);
      setSubsection("Editorial");
    };
    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);

  useEffect(() => {
    document.title = `${page === "Sound/Music" ? "Sound" : page} | New Wave`;
  }, [page]);

  const go = (next: Page) => {
    const nextPath = pagePaths[next];
    if (window.location.pathname !== nextPath) window.history.pushState({}, "", nextPath);
    setPage(next);
    setMenuOpen(false);
    if (next === "New Wave") setSubsection("Editorial");
    setExpression("idle");
    window.scrollTo(0, 0);
  };

  const onPageLink = (event: MouseEvent<HTMLAnchorElement>, next: Page) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(next);
  };

  const ask = (next: Page) => {
    go(next);
    setAssistantOpen(true);
    setMessage(tips[next]);
    setExpression("thinking");
  };

  const current = page === "Home" && content?.homepage
    ? {
        ...copy.Home,
        eyebrow: content.homepage.heroEyebrow || copy.Home.eyebrow,
        title: content.homepage.heroTitle || copy.Home.title,
        description: content.homepage.heroText || copy.Home.description,
      }
    : copy[page];
  const homeImage = page === "Home" ? content?.homepage?.heroImage : undefined;
  const products = content?.products || [];
  const events = content?.events || [];
  const artists = content?.artists || [];
  const releases = content?.releases || [];
  const values = content?.about?.values?.length
    ? content.about.values
    : [
        { title: "Stay curious.", description: "Follow the things that make you look twice, listen closer and ask better questions." },
        { title: "Make room.", description: "Good culture grows when different people, ideas and perspectives meet." },
        { title: "Feel the moment.", description: "Take your time. Find the good in the everyday. Bring good energy with you." },
      ];
  const editorial = content?.editorial.filter((item) => {
    const normalized = item.format?.toLowerCase();
    return normalized === subsection.toLowerCase()
      || (subsection === "Editorial" && normalized === "article")
      || (subsection === "Interviews" && normalized === "interview");
  }) || [];
  const featured = [
    ...(content?.homepage?.featuredEvents || []).map((item) => ({ id: item._id, kind: "EVENT", title: item.title, detail: item.venue || item.city || "New Wave gathering", image: item.poster, target: "Events" as Page })),
    ...(content?.homepage?.featuredReleases || []).map((item) => ({ id: item._id, kind: "SOUND", title: item.title, detail: item.artist || item.releaseType || "New Wave sound", image: item.coverArt, target: "Sound/Music" as Page })),
    ...(content?.homepage?.featuredArtists || []).map((item) => ({ id: item._id, kind: "ARTIST", title: item.name, detail: item.shortBio || "New Wave artist", image: item.portrait, target: "Artists" as Page })),
  ];
  const configuredCta = page === "Home" ? content?.homepage?.primaryCtaUrl?.trim() : "";
  const normalizedCta = configuredCta ? configuredCta.toLowerCase().replace(/\/+$/, "") || "/" : "";
  const targetPage = configuredCta ? pages.find((candidate) => pagePaths[candidate] === normalizedCta) : undefined;
  const heroHref = page === "Home" ? (configuredCta || pagePaths["New Wave"]) : pagePaths.Home;
  const heroTarget = page === "Home" ? targetPage : "Home";

  return <main className="nw">
    <header className="nw-header">
      <a className="nw-brand" href="/" onClick={(event) => onPageLink(event, "Home")} aria-label="New Wave home"><span>NEW</span><i>WAVE</i></a>
      <span className="nw-tagline">THE INTERNET NEEDS A BEACH DAY</span>
      <button className="nw-menu" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="nw-main-nav">{menuOpen ? "CLOSE" : "MENU"}</button>
      <nav id="nw-main-nav" className={menuOpen ? "nw-nav is-open" : "nw-nav"} aria-label="Main navigation">
        {pages.map((item) => <a key={item} href={pagePaths[item]} onClick={(event) => onPageLink(event, item)} aria-current={page === item ? "page" : undefined}>{item === "Sound/Music" ? "Sound" : item}</a>)}
      </nav>
    </header>

    <section className={`nw-hero nw-hero-${page.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
      <div className="nw-hero-copy">
        <p className="nw-eyebrow">{current.eyebrow}</p>
        <h1>{page === "Home" && !content?.homepage?.heroTitle ? <>Catch a<br /><em>different</em> wave.</> : current.title}</h1>
        <p className="nw-description">{current.description}</p>
        <a className="nw-primary" href={heroHref} onClick={heroTarget ? (event) => onPageLink(event, heroTarget) : undefined}>
          {page === "Home" ? content?.homepage?.primaryCtaLabel || "EXPLORE NEW WAVE" : "BACK TO HOME"}<span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="nw-hero-art" aria-hidden="true" style={homeImage ? { backgroundImage: `linear-gradient(0deg, #103c5215, #103c5215), url("${homeImage}")` } : undefined}>
        <span className="nw-sun" /><span className="nw-wave nw-wave-one" /><span className="nw-wave nw-wave-two" /><span className="nw-wave nw-wave-three" />
        <span className="nw-art-note">SUN · SEA · SOUND</span>
      </div>
      <p className="nw-hero-note">SLOW DOWN. LOOK AROUND. FIND YOUR WAVE.</p>
    </section>

    {page === "Home" && <>
      <section className="nw-home-grid" aria-labelledby="nw-home-intro">
        <div className="nw-intro"><span>01 / THE NEW WAVE UNIVERSE</span><h2 id="nw-home-intro">Good energy<br />travels.</h2><p>Explore a growing world of style, sound, events and independent culture. Stay a while.</p><a className="nw-text-link" href={pagePaths.About} onClick={(event) => onPageLink(event, "About")}>GET TO KNOW US <span aria-hidden="true">↗</span></a></div>
        {(["Shop", "New Wave", "Sound/Music", "Events"] as Page[]).map((item, i) => <a className={`nw-feature nw-feature-${i + 1}`} key={item} href={pagePaths[item]} onClick={(event) => onPageLink(event, item)}><small>0{i + 1} / {(["OBJECTS & STYLE", "STORIES & IDEAS", "THE SOUNDTRACK", "OUT IN THE WORLD"])[i]}</small><strong>{item === "Sound/Music" ? "Sound" : item}<span aria-hidden="true">↗</span></strong><span>{(["Pieces to take with you.", "Editorial, images, voices and culture.", "Press play. Stay a little longer.", "Good people, in good places."])[i]}</span></a>)}
      </section>
      {featured.length > 0 && <section className="nw-home-featured"><div className="nw-section-heading"><span>FROM THE NEW WAVE WORLD</span><h2>Good things, just in.</h2></div><div className="nw-featured-grid">{featured.map((item) => <a key={`${item.kind}-${item.id}`} href={pagePaths[item.target]} onClick={(event) => onPageLink(event, item.target)} style={item.image ? { backgroundImage: `linear-gradient(0deg, #103c52dd, #103c5220), url("${item.image}")` } : undefined}><small>{item.kind}</small><b>{item.title}</b><span>{item.detail}</span></a>)}</div></section>}
    </>}

    {page === "Shop" && <section className="nw-content">
      <div className="nw-section-heading"><span>OBJECTS FOR THE EVERYDAY</span><h2>Good things to live in.</h2><p>Considered staples with a little New Wave spirit.</p></div>
      {products.length ? <div className="nw-product-grid">{products.map((product, i) => <article className="nw-product" key={product._id}><div className="nw-product-art">{product.image ? <img src={product.image} alt={product.title} /> : <span>NEW WAVE · {String(i + 1).padStart(2, "0")}</span>}</div><small>{product.category || "NEW WAVE"}</small><h3>{product.title}</h3><p>{product.description}</p>{typeof product.price === "number" && <strong>{formatPrice(product.price, product.currency)}</strong>}</article>)}</div> : <div className="nw-empty"><span>THE FIRST DROP</span><h3>The collection is taking shape.</h3><p>New Wave pieces and their details will appear here once they’re ready.</p></div>}
      <p className="nw-provider-note">Checkout will be added when the shop is connected.</p>
    </section>}

    {page === "Events" && <section className="nw-content">
      <div className="nw-section-heading"><span>THE NEW WAVE CALENDAR</span><h2>Make a day of it.</h2><p>Gatherings, sessions, and nights worth remembering.</p></div>
      {events.length ? <div className="nw-event-grid">{events.map((event) => <article className="nw-event-card" key={event._id} style={event.poster ? { backgroundImage: `linear-gradient(0deg, #103c52df, #103c5240), url("${event.poster}")` } : undefined}><span>NEW WAVE EVENT</span><h3>{event.title}</h3><p>{event.description}</p><small>{[event.venue, event.city, event.startsAt ? new Date(event.startsAt).toLocaleString() : ""].filter(Boolean).join(" · ")}</small>{event.ticketUrl && <a className="nw-outline" href={event.ticketUrl} target="_blank" rel="noreferrer">EVENT DETAILS <span aria-hidden="true">↗</span></a>}</article>)}</div> : <div className="nw-empty"><span>THE NEW WAVE CALENDAR</span><h3>Good things are being planned.</h3><p>Confirmed dates, venues, and ticket links will appear here when they’re announced.</p></div>}
    </section>}

    {page === "Sound/Music" && <section className="nw-content">
      <div className="nw-section-heading"><span>THE NEW WAVE SOUND</span><h2>A soundtrack for the in-between.</h2><p>Discover the latest sounds and releases from the New Wave community.</p></div>
      {releases.length ? <div className="nw-mix-grid">{releases.map((release, i) => <article className="nw-mix" key={release._id}><div className="nw-mix-art">{release.coverArt && <img src={release.coverArt} alt={`${release.title} cover art`} />}<span>0{i + 1}</span></div><small>{[release.releaseType, release.artist].filter(Boolean).join(" · ") || "NEW RELEASE"}</small><h3>{release.title}</h3><p>{release.description}</p><div className="nw-stream-links">{[release.spotifyUrl, release.appleMusicUrl, release.youtubeUrl].filter((url): url is string => Boolean(url)).map((url) => <a key={url} href={url} target="_blank" rel="noreferrer">LISTEN ON {streamName(url)} <span aria-hidden="true">↗</span></a>)}</div></article>)}</div> : <div className="nw-empty"><span>THE NEW WAVE SOUND</span><h3>The first releases are on their way.</h3><p>Official streaming links will appear here when the music is ready to share.</p></div>}
    </section>}

    {page === "Artists" && <section className="nw-content">
      <div className="nw-section-heading"><span>PEOPLE MAKE THE WAVE</span><h2>Creative energy, shared.</h2><p>Meet the artists, selectors, photographers, and independent thinkers shaping what comes next.</p></div>
      {artists.length ? <div className="nw-artist-grid">{artists.map((artist, i) => <article className="nw-artist-card" key={artist._id}><div className="nw-artist-art">{artist.portrait ? <img src={artist.portrait} alt={artist.name} /> : <span>0{i + 1}</span>}</div><small>{artist.genres?.join(" · ") || "NEW WAVE ARTIST"}</small><h3>{artist.name}</h3><p>{artist.shortBio}</p><div className="nw-stream-links">{[artist.instagram, artist.spotify, artist.appleMusic].filter((url): url is string => Boolean(url)).map((url) => <a key={url} href={url} target="_blank" rel="noreferrer">VISIT PROFILE <span aria-hidden="true">↗</span></a>)}</div></article>)}</div> : <div className="nw-empty"><span>PEOPLE MAKE THE WAVE</span><h3>Meet the community soon.</h3><p>Artist profiles will appear here as they’re added.</p></div>}
      <div className="nw-submit-panel"><div><span>YOUR TURN</span><h3>Got something good brewing?</h3><p>Artist submissions aren’t open yet. We’ll add a direct submission link when the team inbox is connected.</p></div></div>
    </section>}

    {page === "About" && <section className="nw-content nw-about-page">
      <div className="nw-about-lead"><div className="nw-section-heading"><span>WHAT WE’RE ABOUT</span><h2>{content?.about?.title || <>A coastal state<br />of mind.</>}</h2></div><p>{content?.about?.intro || "New Wave is a lifestyle and culture space for people who are curious, creative and open to what comes next. A place to find good energy, discover new voices and leave a little room for the unexpected."}</p></div>
      {content?.about?.coverImage && <figure className="nw-about-cover"><img src={content.about.coverImage} alt={content.about.title || "New Wave"} /></figure>}
      {content?.about?.story && <div className="nw-about-story">{content.about.story.split(/\n+/).filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>}
      <div className="nw-values-grid">{values.map((value, i) => <article key={`${value.title}-${i}`}><span>0{i + 1}</span><h3>{value.title}</h3><p>{value.description}</p></article>)}</div>
      <div className="nw-about-signoff"><span>NEW WAVE IS A FEELING.</span><strong>Come as you are. Leave with a little more.</strong></div>
    </section>}

    {page === "New Wave" && <section className="nw-content">
      <div className="nw-section-heading"><span>THE NEW WAVE EDIT</span><h2>Culture moves in every direction.</h2><p>Ideas, images, conversations, and the things shaping the world around us.</p></div>
      <div className="nw-tabs" role="tablist" aria-label="New Wave editorial categories">{subsections.map((item) => <button type="button" role="tab" aria-selected={subsection === item} className={subsection === item ? "selected" : ""} key={item} onClick={() => setSubsection(item)}>{item}</button>)}</div>
      {editorial.length ? <div className="nw-editorial-grid">{editorial.map((story) => <article className="nw-editorial-card" key={story._id}>{story.coverImage && <img src={story.coverImage} alt={story.title} />}<small>{story.format || subsection}{story.author ? ` · ${story.author}` : ""}</small><h3>{story.title}</h3><p>{story.excerpt || story.body}</p></article>)}</div> : <div className="nw-editorial-panel"><div className={`nw-panel-art panel-${subsections.indexOf(subsection)}`}><span>NW / 00{subsections.indexOf(subsection) + 1}</span><b>{subsection.toUpperCase()}</b></div><div><small>THE NEW WAVE EDIT / {subsection.toUpperCase()}</small><h3>{subsection === "Editorial" ? "Ideas worth staying for." : subsection === "Photography" ? "A different point of view." : subsection === "Interviews" ? "Meet the minds behind the motion." : "The world around the wave."}</h3><p>{subsection === "Editorial" ? "Notes, essays and fresh perspectives from across independent culture." : subsection === "Photography" ? "Visual stories, places and people seen through a different lens." : subsection === "Interviews" ? "Conversations with the people making things, moving ideas and asking questions." : "A living collection of style, sound, community and everyday discoveries."}</p><span className="nw-coming-label">FIRST STORIES COMING SOON</span></div></div>}
    </section>}

    <section className="nw-newsletter" aria-labelledby="nw-newsletter-title"><div><small>LET’S KEEP IN TOUCH</small><h2 id="nw-newsletter-title">A little wave<br />in your inbox.</h2></div><p>Newsletter sign-up is being set up. We’ll open it here when the email service is connected.</p></section>
    <footer className="nw-footer"><a className="nw-brand" href="/" onClick={(event) => onPageLink(event, "Home")} aria-label="New Wave home"><span>NEW</span><i>WAVE</i></a><span>THE INTERNET NEEDS A BEACH DAY.</span><nav aria-label="Footer navigation">{pages.map((item) => <a key={item} href={pagePaths[item]} onClick={(event) => onPageLink(event, item)}>{item === "Sound/Music" ? "Sound" : item}</a>)}<a href="/admin">Admin sign in</a></nav><span>© NEW WAVE</span></footer>

    <aside className={assistantOpen ? "nw-assistant is-open" : "nw-assistant"} aria-label="New Wave surfer guide">
      {assistantOpen && <section className="nw-assistant-bubble" aria-live="polite"><div className="nw-assistant-top"><span>YOUR NEW WAVE GUIDE</span><button type="button" aria-label="Close assistant message" onClick={() => { setAssistantOpen(false); setExpression("idle"); }}>×</button></div><p>{message}</p><div className="nw-assistant-actions"><button type="button" onClick={() => ask("New Wave")}>Explore</button><button type="button" onClick={() => ask("Shop")}>Shop</button><button type="button" onClick={() => ask("Events")}>Events</button></div></section>}
      <button className="nw-assistant-character" type="button" aria-label={assistantOpen ? "Close your New Wave guide" : "Talk to your New Wave guide"} aria-expanded={assistantOpen} onClick={() => { const opening = !assistantOpen; setAssistantOpen(opening); setExpression(opening ? "talking" : "idle"); if (opening) setMessage(tips[page]); }}><img src={expressions[expression]} alt="" /></button>
    </aside>
  </main>;
};
