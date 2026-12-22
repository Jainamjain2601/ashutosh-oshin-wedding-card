"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "../site.config";
import { useReveal, useScrollProgress, useCountdown } from "./hooks";
import { motion } from "motion/react";

const pad = (n) => String(n).padStart(2, "0");

/* ---------- small ornaments (SVG) ---------- */
const A = (n) => `/a/${n}`;
const Sunburst = ({ className = "" }) => <img className={`sunburst ${className}`} src={A("sunburst-divider.webp")} alt="" />;
const Lotus = () => <img className="lotus-img" src={A("lotus-divider.webp")} alt="" />;
const Divider = () => <img className="divider-img" src={A("divider-star.webp")} alt="" />;
const Ganesh = () => <img className="ganesh" src={A("ganesh.webp")} alt="Ganesh" />;

/* ---------- scroll-driven word reveal ---------- */
function WordReveal({ text }) {
  const [ref, p] = useScrollProgress("view");
  const words = text.split(" ");
  const k = Math.min(1, Math.max(0, (p - 0.35) / 0.35)) * words.length;
  return (
    <p ref={ref} className="story">
      {words.map((w, i) => (<span key={i} style={{ opacity: Math.min(1, Math.max(0.18, k - i + 1)) }}>{w} </span>))}
    </p>
  );
}

/* ---------- placeholder / photo ---------- */
function Photo({ src, label, className = "", style }) {
  return src ? <img src={src} alt={label} className={className} style={style} /> : <div className={`ph ${className}`} style={style}><span>{label}</span></div>;
}

/* ---------- sections ---------- */
function Cover({ onEnter, leaving }) {
  return (
    <section className={`cover ${leaving ? "leave" : ""}`}>
      <Photo src={site.coverPhoto} label="Your photo" className="cover-photo" />
      <div className="cover-card">
        <h1 className="names"><span>{site.groom}</span> <em>weds</em> <span>{site.bride}</span></h1>
        <p className="cover-date">{site.dateLabel}</p>
        <button className="enter" onClick={onEnter}><i>✦</i><b>Tap to Enter</b><i>✦</i></button>
      </div>
    </section>
  );
}

/* ---------- Slide 0 : the door ---------- */
function DoorGate({ opening, closing, onTap, onDone }) {
  const swing = { duration: 4, ease: [0.3, 0.1, 0.2, 1] };
  const cam = { duration: 4.8, ease: [0.3, 0, 0.25, 1] };
  const fade = { duration: 0.7, ease: "easeOut" };
  return (
    <motion.section className="dg" onClick={opening ? undefined : onTap}
      initial={{ opacity: 1 }} animate={{ opacity: closing ? 0 : 1 }} transition={{ duration: 0.9, ease: "easeInOut" }}>
      <div className="dg-stage">
        <div className="dg-reveal">
          <motion.div className="dg-reveal-img" initial={{ scale: 1 }} animate={{ scale: opening ? 1.2 : 1 }} transition={cam} />
        </div>
        <div className="dg-doors">
          <motion.img className="dg-door left" src={A("door-left.png")} alt="" draggable="false"
            initial={{ rotateY: 0 }} animate={{ rotateY: opening ? 76 : 0 }} transition={swing} />
          <motion.img className="dg-door right" src={A("door-right.png")} alt="" draggable="false"
            initial={{ rotateY: 0 }} animate={{ rotateY: opening ? -76 : 0 }} transition={swing}
            onAnimationComplete={() => { if (opening) onDone(); }} />
        </div>
        <img className="dg-arch" src={A("door-arch.png")} alt="" />
        <img className="dg-floor" src={A("door-floor.png")} alt="" />
        <img className="dg-bowl bl" src={A("door-bowl.png")} alt="" />
        <img className="dg-bowl br" src={A("door-bowl.png")} alt="" />
        <img className="dg-garland gl" src={A("door-garland.png")} alt="" />
        <img className="dg-garland gr" src={A("door-garland.png")} alt="" />
        <motion.div className="dg-overlay" initial={{ opacity: 1 }} animate={{ opacity: opening ? 0 : 1 }} transition={fade}>
          <img className="dg-mono" src={A("door-monogram.png")} alt="" />
        </motion.div>
        <motion.div className="dg-btn" initial={{ opacity: 1 }} animate={{ opacity: opening ? 0 : 1 }} transition={fade}>
          <img src={A("door-button.png")} alt="" />
          <span>Tap to Open</span>
        </motion.div>
      </div>
    </motion.section>
  );
}

function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setY(window.scrollY)); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);
  return (
    <section className="scene-hero">
      <img className="sk" src={A("sky.webp")} alt="" />
      <img className="sn" src={A("sun.webp")} alt="" style={{ transform: `translate(-50%, ${y * 0.12}px)` }} />
      <img className="cl c1" src={A("clouds.webp")} alt="" style={{ transform: `translateX(${y * -0.05}px)` }} />
      <img className="cl c2" src={A("clouds.webp")} alt="" style={{ transform: `translateX(${y * 0.04}px) scaleX(-1)` }} />
      <svg className="birds" viewBox="0 0 120 50" aria-hidden><g fill="none" stroke="#5a3a28" strokeWidth="1.6" strokeLinecap="round"><path d="M8 18q6-8 12 0q6-8 12 0" /><path d="M50 8q5-6 10 0q5-6 10 0" /><path d="M78 30q4-5 8 0q4-5 8 0" /><path d="M30 38q3-4 6 0q3-4 6 0" /><path d="M96 14q5-6 10 0q5-6 10 0" /><path d="M64 42q4-5 8 0q4-5 8 0" /><path d="M14 44q3-4 6 0q3-4 6 0" /></g></svg>
      <img className="mt" src={A("mountain-forest.webp")} alt="" style={{ transform: `translateY(${y * -0.28}px)` }} />
      <div className="tm" style={{ transform: `translateY(${y * 0.08}px)` }} />
      <img className="florals" src={A("florals-frame.webp")} alt="" />
      <img className="bell lb" src={A("garland.webp")} alt="" />
      <img className="bell rb" src={A("bell-1.webp")} alt="" />
      <div className="hero-names" style={{ transform: `translateY(${Math.min(y, 600) * 0.35}px)`, opacity: Math.max(0, 1 - y / 520) }}>
        <h2>{site.groom}</h2><em>weds</em><h2>{site.bride}</h2>
      </div>
      <div className="scroll-hint" style={{ opacity: Math.max(0, 1 - y / 120) }}>scroll ↓</div>
    </section>
  );
}

function Blessing() {
  const ref = useReveal();
  return (
    <section className="blessing temple-sec">
      <div className="temple-body"><div ref={ref} className="arch-card reveal">
        <p className="deva sm">॥ श्री गणेशाय नमः ॥</p>
        <Ganesh />
        <p className="deva">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
        <h3 className="bless-h">With The Heavenly Blessings From</h3>
        <p className="soft">{site.blessingsFrom.map((l, i) => <span key={i}>{l}<br /></span>)}</p>
        <p className="invite">With immense joy and happiness,<br />the {site.hostFamily} Family invites you and your family to celebrate the wedding of their beloved children</p>
        <div className="big-name">{site.groom}</div>
        <p className="soft">{site.groomParents}</p>
        <div className="with">with</div>
        <div className="big-name">{site.bride}</div>
        <p className="soft">{site.brideParents}</p>
      </div></div>
    </section>
  );
}

function EventCard({ e, i }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="ev reveal" style={{ transitionDelay: `${(i % 3) * 120}ms` }}>
      <div className="ev-in">
        <h4>{e.name}</h4><b>{e.date}</b><span>{e.place}</span><span>{e.time}</span>
      </div>
    </div>
  );
}
function Scene() { return <div className="scene"><img src={A("garden-peacock.webp")} alt="" /></div>; }
function Events() {
  const ref = useReveal();
  return (
    <section className="events peacock-sec">
      <img className="rays rl" src={A("rays-left.webp")} alt="" /><img className="rays rr" src={A("rays-right-a.webp")} alt="" />
      <div ref={ref} className="reveal"><h2 className="h-serif">A Journey of Celebration</h2><p className="sub">Mark Your Calendars, We Can’t Wait to Celebrate</p></div>
      <div className="ev-grid">{site.events.map((e, i) => <EventCard key={e.name} e={e} i={i} />)}</div>
      <div className="lotus-wrap"><Lotus /></div>
    </section>
  );
}

function Couple() {
  const ref = useReveal();
  const photos = site.gallery.length ? site.gallery : [null, null, null, null, null, null];
  const loop = [...photos, ...photos];
  return (
    <section className="couple mandap-sec">
      <div ref={ref} className="reveal"><h2 className="h-serif dark">Meet the<br />BRIDE &amp; GROOM</h2></div>
      <div className="scallop">
        <Lotus />
        <WordReveal text={site.story} />
        <Sunburst />
      </div>
      <div className="marquee"><div className="track">{loop.map((s, i) => <Photo key={i} src={s} label="Photo" className="mq" />)}</div></div>
      <div className="framed"><Photo src={site.mainPhoto} label="Your favourite photo of the two of you" className="framed-img" /><img className="frame-over" src={A("photo-frame.png")} alt="" /></div>
    </section>
  );
}

function Venue() {
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const v = site.venues[i];
  const q = encodeURIComponent(v.mapQuery);
  const copy = async () => { try { await navigator.clipboard.writeText(`${v.name}, ${v.address}`); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {} };
  const ref = useReveal();
  return (
    <section className="venue">
      <div ref={ref} className="reveal">
        <h2 className="h-serif dark">Looking forward to see you</h2>
        <div className="map">
          <iframe title="map" loading="lazy" src={`https://maps.google.com/maps?q=${q}&output=embed`} />
          <a className="open" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
        </div>
        <div className="vcard"><div><h5>{v.name}</h5><p>{v.address}</p></div><button onClick={copy} aria-label="Copy address">{copied ? "✓" : "⧉"}</button></div>
        <div className="tabs">{site.venues.map((x, k) => <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)}>{x.tab}</button>)}</div>
      </div>
    </section>
  );
}

function Rsvp() {
  const [name, setName] = useState(""), [ev, setEv] = useState(""), [n, setN] = useState("");
  const ok = name.trim() && ev && n;
  const send = (e) => {
    e.preventDefault(); if (!ok) return;
    const msg = `Hi! This is ${name.trim()}. I'll be attending ${ev} for ${site.groom} & ${site.bride}'s wedding with ${n} ${n === "1" ? "person" : "people"} in total. 🙏`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  const ref = useReveal();
  return (
    <section className="rsvp">
      <Sunburst />
      <form ref={ref} onSubmit={send} className="rsvp-card reveal">
        <h3>Please confirm your presence</h3>
        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
        <div className="row">
          <select value={ev} onChange={(e) => setEv(e.target.value)}><option value="">Select Event</option><option>All Events</option>{site.events.map((x) => <option key={x.name}>{x.name}</option>)}</select>
          <select value={n} onChange={(e) => setN(e.target.value)}><option value="">No. of People</option>{[...Array(50)].map((_, k) => <option key={k}>{k + 1}</option>)}</select>
        </div>
        <button type="submit" disabled={!ok}>Send via WhatsApp</button>
      </form>
      <Sunburst />
    </section>
  );
}

function Countdown() {
  const t = useCountdown(site.weddingDate);
  const ref = useReveal();
  const cells = t ? [["Days", t.days], ["Hours", t.hours], ["Minutes", t.minutes], ["Seconds", t.seconds]] : [];
  return (
    <section className="countdown">
      <div ref={ref} className="reveal">
        <h2 className="h-serif">The Countdown<br />to forever begins</h2>
        <p className="soft big">Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives</p>
        <div className="divider gold"><span /><i>✦</i><span /></div>
        <div className="clock">{cells.map(([l, v]) => <div key={l}><b>{pad(v)}</b><small>{l}</small></div>)}</div>
      </div>
      <div className="garden"><img src={A("elephant-pond.webp")} alt="" /></div>
      <footer>{site.groom} &amp; {site.bride} · {site.dateLabel}</footer>
    </section>
  );
}

/* ---------- page ---------- */
export default function Invitation() {
  const [entered, setEntered] = useState(false);
  const [opening, setOpening] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => { document.body.style.overflow = entered ? "" : "hidden"; }, [entered]);

  const startOpen = () => {
    if (opening) return;
    setOpening(true);
  };
  const doorsDone = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => { setEntered(true); window.scrollTo(0, 0); }, 850);
  };

  return (
    <main>
      <Hero /><Blessing /><Events /><Couple /><Venue /><Rsvp /><Countdown />
      {!entered && <DoorGate opening={opening} closing={closing} onTap={startOpen} onDone={doorsDone} />}
    </main>
  );
}
