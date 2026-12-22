"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { card } from "../content/gandhi-card";
import { useCountdown } from "./hooks";

const image = "/a/jain-temple-clean.jpg";
const ease = [0.22, 1, 0.36, 1];
const ornament = <svg className="j-ornament" viewBox="0 0 240 52" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
  <path d="M0 27h82m76 0h82" />
  <path d="M120 37c-8-7-10-16 0-30 10 14 8 23 0 30Z" />
  <path d="M118 37c-15 0-21-8-22-20 14 3 22 10 22 20Zm4 0c15 0 21-8 22-20-14 3-22 10-22 20Z" />
  <path d="M116 39c-15 5-25-1-29-11 12 0 22 3 29 11Zm8 0c15 5 25-1 29-11-12 0-22 3-29 11Z" />
  <path d="M91 42c19 5 39 5 58 0" />
</svg>;

function Reveal({ children, className = "", delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }}
    transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>;
}

function Gate({ opening, onTap, onOpened }) {
  const reduced = useReducedMotion();
  const swing = { duration: 3.55, ease: [0.3, 0.04, 0.16, 1] };
  return <motion.section className="j-gate" aria-label="विवाह निमंत्रण का प्रवेश द्वार"
    initial={{ opacity: 1 }} exit={{ opacity: 0, scale: reduced ? 1 : 1.025 }}
    transition={{ duration: reduced ? 0 : 0.85, ease }}>
    <div className="j-gate-stage">
      <div className="j-gate-reveal">
        <motion.img className="j-gate-temple" src={image} alt="" initial={{ scale: 1 }}
          animate={{ scale: opening ? 1.12 : 1 }}
          transition={{ duration: 4.05, ease: [0.22, 0.05, 0.24, 1] }} />
        <motion.div className="j-gate-light" initial={{ opacity: 0, scaleX: 0.1 }}
          animate={{ opacity: opening ? 0.68 : 0, scaleX: opening ? 1 : 0.1 }}
          transition={{ duration: 2.8, delay: opening ? 0.35 : 0, ease }} />
      </div>
      <div className="j-gate-doors" aria-hidden="true">
        <motion.img className="j-gate-door left" src="/a/door-left.png" alt="" draggable="false"
          initial={{ rotateY: 0 }} animate={{ rotateY: opening ? 80 : 0 }} transition={swing} />
        <motion.img className="j-gate-door right" src="/a/door-right.png" alt="" draggable="false"
          initial={{ rotateY: 0 }} animate={{ rotateY: opening ? -80 : 0 }} transition={swing}
          onAnimationComplete={() => { if (opening && !reduced) onOpened(); }} />
      </div>
      <img className="j-gate-arch" src="/a/door-arch.png" alt="" />
      <img className="j-gate-floor" src="/a/door-floor.png" alt="" />
      <img className="j-gate-bowl left" src="/a/door-bowl.png" alt="" />
      <img className="j-gate-bowl right" src="/a/door-bowl.png" alt="" />
      <img className="j-gate-garland left" src="/a/door-garland.png" alt="" />
      <img className="j-gate-garland right" src="/a/door-garland.png" alt="" />
      <motion.div className="j-gate-seal deva" initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: opening ? 0 : 1, y: opening ? -10 : 0 }}
        transition={{ duration: 0.55, ease }}>
        <span aria-hidden="true">✦</span>{card.family}
      </motion.div>
      <motion.button type="button" className="j-gate-button" onClick={onTap} disabled={opening}
        aria-label="निमंत्रण खोलें" initial={{ opacity: 1 }} animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.55, ease }}>
        <img src="/a/door-button.png" alt="" /><span>Tap to Open</span>
      </motion.button>
    </div>
  </motion.section>;
}

function Hero({ entered }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  return <section ref={ref} className="j-hero" aria-label="गांधी परिवार का विवाह निमंत्रण">
    <div className="j-hero-stage">
      <motion.img className="j-hero-temple" src={image} alt="सूर्योदय में झील के किनारे श्वेत जैन मंदिर"
        style={reduced ? undefined : { y: artY }} initial={{ scale: reduced ? 1 : 1.12 }}
        animate={{ scale: entered ? 1 : 1.12 }} transition={{ duration: 3.2, ease }} />
      <div className="j-hero-vignette" />
      <motion.div className="j-hero-copy deva" initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : 20 }}
        transition={{ duration: 1.5, delay: entered ? 0.5 : 0, ease }}>
        <span className="j-eyebrow">{card.invocation}</span>{ornament}
        <h1>{card.family}</h1><p>{card.dateLabel}</p>
      </motion.div>
      <motion.div className="j-scroll-cue deva" initial={{ opacity: 0 }}
        animate={{ opacity: entered ? 1 : 0 }}
        transition={{ duration: 1.3, delay: entered ? 1.5 : 0 }}>
        नीचे स्क्रॉल करें <span aria-hidden="true">↓</span>
      </motion.div>
    </div>
  </section>;
}

function Invocation() {
  return <section className="j-section j-invocation deva"><Reveal className="j-paper">
    <span className="j-eyebrow">{card.invocation}</span>
    <img className="j-ganesh" src="/a/ganesh.webp" alt="" />
    <p className="j-shloka">{card.shloka}</p>{ornament}
  </Reveal></section>;
}

function Welcome() {
  return <section className="j-section j-welcome deva"><Reveal>
    {ornament}<div className="j-welcome-lines">{card.welcome.map(line => <p key={line}>{line}</p>)}</div>
    <span className="j-signature">{card.family}</span>
  </Reveal></section>;
}

function Couple() {
  return <section className="j-section j-couple deva"><Reveal className="j-couple-content">
    <img className="j-facade" src="/a/jain-temple-facade.png" alt="" />
    <span className="j-eyebrow">{card.family}</span>
    <div className="j-couple-names">
      <div><small>वर</small><strong className={card.groom ? "" : "j-placeholder"}>{card.groom || "वर का नाम"}</strong></div>
      <span className="j-couple-amp" aria-hidden="true">&amp;</span>
      <div><small>वधू</small><strong className={card.bride ? "" : "j-placeholder"}>{card.bride || "वधू का नाम"}</strong></div>
    </div>
    <p className="j-couple-date">{card.dateLabel}</p>
  </Reveal></section>;
}

function Events() {
  return <section className="j-section j-events deva">
    <Reveal className="j-section-heading">{ornament}<h2>शुभ विवाह कार्यक्रम</h2></Reveal>
    <div className="j-event-list">{card.events.map((event, index) =>
      <Reveal className="j-event" key={event.name} delay={(index % 2) * 0.08}>
        <span className="j-event-number">{String(index + 1).padStart(2, "0")}</span>
        <div className="j-event-copy"><h3>{event.name}</h3><p>{event.day} · {event.date}</p></div>
        <span className="j-event-time">{event.time}</span>
      </Reveal>)}</div>
  </section>;
}

function Venue() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(card.venue.mapQuery)}`;
  return <section className="j-section j-venue deva"><Reveal className="j-venue-card">
    {ornament}<span className="j-eyebrow">पाणिग्रहण संस्कार</span>
    <h2>{card.dateLabel}</h2><p className="j-celebration">{card.celebration}</p>
    <div className="j-venue-rule" /><h3>{card.venue.name}</h3><p>{card.venue.address}</p>
    <a href={map} target="_blank" rel="noreferrer">मानचित्र देखें <span aria-hidden="true">↗</span></a>
  </Reveal></section>;
}

function Baraat() {
  return <section className="j-section j-baraat deva"><Reveal className="j-baraat-content">
    {ornament}<h2>बारात</h2><p>{card.baraat.text}</p>
  </Reveal></section>;
}

function Countdown() {
  const count = useCountdown(card.weddingDate);
  const items = count ? [["दिन", count.days], ["घंटे", count.hours], ["मिनट", count.minutes], ["सेकंड", count.seconds]] : [];
  return <section className="j-section j-countdown deva"><Reveal>
    {ornament}<h2>पाणिग्रहण संस्कार</h2><p>{card.dateLabel}</p>
    <div className="j-clock" aria-label="विवाह तक शेष समय">
      {items.map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
    </div>
    <span className="j-signature">{card.family}</span>
  </Reveal></section>;
}

export default function JainInvitation() {
  const [opening, setOpening] = useState(false);
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = entered ? previous : "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [entered]);
  const open = () => {
    if (opening) return;
    if (reduced) { setEntered(true); return; }
    setOpening(true);
  };
  return <main>
    <Hero entered={entered} /><Invocation /><Welcome /><Couple />
    <Events /><Venue /><Baraat /><Countdown />
    <AnimatePresence>{!entered && <Gate opening={opening} onTap={open} onOpened={() => setEntered(true)} />}</AnimatePresence>
  </main>;
}
