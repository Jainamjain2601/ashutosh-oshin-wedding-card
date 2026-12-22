"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { card } from "../content/gandhi-card";
import { useCountdown } from "./hooks";

function TempleScene({ opening, progress, reduced }) {
  const gate = opening !== undefined;
  const zoom = useTransform(progress, [0, 1], [1.12, 1.20]);
  const rise = useTransform(progress, [0, 1], ["0%", "-4%"]);
  const approach = useTransform(progress, [0, 1], [1, 1.13]);
  const move = !gate && !reduced;
  const transition = { duration: 3.55, ease: [0.22, 0.05, 0.24, 1] };
  return <motion.div className={gate ? "j-gate-temple" : "j-hero-temple"}
    style={move ? { scale: zoom, y: rise } : undefined}
    animate={gate ? { scale: opening ? 1.12 : 1 } : undefined} transition={transition}>
    <img className="j-valley" src="/a/valley-master.webp" alt="" />
    <motion.img className="j-sanctuary" src="/a/jain-temple-facade.webp"
      alt={gate ? "" : "सूर्योदय में झील के किनारे श्वेत जैन मंदिर"}
      style={move ? { scale: approach } : undefined}
      animate={gate ? { scale: opening ? 1 : 0.94 } : undefined} transition={transition} />
  </motion.div>;
}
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

function Gate({ opening, onTap, onOpened, progress }) {
  const reduced = useReducedMotion();
  const swing = { duration: 3.55, ease: [0.3, 0.04, 0.16, 1] };
  return <motion.section className="j-gate" aria-label="विवाह निमंत्रण का प्रवेश द्वार"
    initial={{ opacity: 1 }} exit={{ opacity: 0, scale: reduced ? 1 : 1.025 }}
    transition={{ duration: reduced ? 0 : 0.85, ease }}>
    <div className="j-gate-stage">
      <div className="j-gate-reveal">
        <TempleScene opening={opening} progress={progress} />
        <motion.div className="j-gate-light" initial={{ opacity: 0, scaleX: 0.1 }}
          animate={{ opacity: opening ? 0.68 : 0, scaleX: opening ? 1 : 0.1 }}
          transition={{ duration: 2.8, delay: opening ? 0.35 : 0, ease }} />
      </div>
      <div className="j-gate-doors" aria-hidden="true">
        <motion.img className="j-gate-door left" src="/a/door-left.webp" alt="" draggable="false"
          initial={{ rotateY: 0 }} animate={{ rotateY: opening ? 80 : 0 }} transition={swing} />
        <motion.img className="j-gate-door right" src="/a/door-right.webp" alt="" draggable="false"
          initial={{ rotateY: 0 }} animate={{ rotateY: opening ? -80 : 0 }} transition={swing}
          onAnimationComplete={() => { if (opening) onOpened(); }} />
      </div>
      <img className="j-gate-arch" src="/a/door-arch.webp" alt="" />
      <img className="j-gate-floor" src="/a/door-floor.webp" alt="" />
      <img className="j-gate-bowl left" src="/a/door-bowl.webp" alt="" />
      <img className="j-gate-bowl right" src="/a/door-bowl.webp" alt="" />
      <img className="j-gate-garland left" src="/a/door-garland.webp" alt="" />
      <img className="j-gate-garland right" src="/a/door-garland.webp" alt="" />
      <motion.div className="j-gate-seal" initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: opening ? 0 : 1, y: opening ? -10 : 0 }}
        transition={{ duration: 0.55, ease }}>
        <img src="/a/door-monogram.webp" alt="" />
      </motion.div>
      <motion.button type="button" className="j-gate-button" onClick={onTap} disabled={opening}
        aria-label="निमंत्रण खोलें" initial={{ opacity: 1 }} animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.55, ease }}>
        <img src="/a/door-button.webp" alt="" /><span>Tap to Open</span>
      </motion.button>
    </div>
  </motion.section>;
}

function TempleBells({ active }) {
  return <div className="j-bells" aria-hidden="true">
    {[0, 1, 2, 3].map(i => {
      const long = i === 1 || i === 2;
      const angle = i < 2 ? 3 : -3;
      return <motion.img key={i} src={long ? "/a/garland.webp" : "/a/bell-1.webp"} alt=""
        style={{ left: ["7%", "14%", "86%", "93%"][i], height: long ? "20%" : "15%", x: "-50%" }}
        animate={{ rotate: active ? [0, angle, 0, -angle, 0] : 0 }}
        transition={active ? { duration: long ? 5.6 : 4.2, delay: i * .23, ease: "easeInOut", repeat: Infinity } : { duration: 0 }} />;
    })}
  </div>;
}

function Hero({ sceneRef, scrollYProgress, entered }) {
  const reduced = useReducedMotion();
  const cloudX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const floralY = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const coupleY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const coupleScale = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.4], [1, 1, 0]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  return <section ref={sceneRef} className="j-hero" aria-label="गांधी परिवार का विवाह निमंत्रण">
    <div className="j-hero-stage">
      <TempleScene progress={scrollYProgress} reduced={reduced} />
      <motion.div className="j-hero-clouds" style={reduced ? undefined : { x: cloudX }}>
        <motion.img src="/a/clouds.webp" alt=""
          animate={{ x: entered && !reduced ? ["0%", "12%"] : "0%" }}
          transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} />
      </motion.div>
      <div className="j-hero-vignette" />
      <motion.div className="j-hero-florals" style={reduced ? undefined : { y: floralY }}>
        <TempleBells active={entered && !reduced} />
        <img src="/a/florals-top.webp" alt="" />
      </motion.div>
      <motion.img className="j-hero-couple" src="/a/couple-back.webp"
        alt="मंदिर की ओर जाते दूल्हा और दुल्हन का पीछे से दृश्य"
        style={reduced ? undefined : { y: coupleY, scale: coupleScale }} />
      <motion.div className="j-hero-copy deva" style={reduced ? undefined : { opacity: titleOpacity }}>
        <motion.div initial={false} animate={{ opacity: entered ? 1 : 0, y: entered || reduced ? 0 : 10 }}
          transition={{ duration: reduced ? 0 : 1.15, ease }}>
        <span className="j-eyebrow">{card.invocation}</span>{ornament}
        <h1>{card.family}</h1><p>{card.dateLabel}</p>
        </motion.div>
      </motion.div>
      <motion.div className="j-scroll-cue deva" style={reduced ? undefined : { opacity: cueOpacity }}>
        नीचे स्क्रॉल करें <span aria-hidden="true">↓</span>
      </motion.div>
    </div>
  </section>;
}

function Invocation() {
  return <section className="j-section j-invocation deva">
    <div className="j-paper">
      <svg className="j-crown" viewBox="0 0 360 110" aria-hidden="true">
        <path id="crown" d="M5 110 Q-1 72 42 65 Q44 32 87 39 Q104 12 140 26 Q160 22 180 5 Q200 22 220 26 Q256 12 273 39 Q316 32 318 65 Q361 72 355 110" fill="#fff7ea" stroke="#bd8134" strokeWidth="8" />
        <use href="#crown" stroke="#ffe6af" strokeWidth="3" />
      </svg>
      <Reveal>
        <span className="j-eyebrow">{card.invocation}</span>
        <img className="j-ganesh" src="/a/ganesh.webp" alt="" />
        <p className="j-shloka">{card.shloka}</p>{ornament}
      </Reveal>
      <Reveal className="j-welcome">
        <div className="j-welcome-lines">{card.welcome.map(line => <p key={line}>{line}</p>)}</div>
        <span className="j-signature">{card.family}</span>
      </Reveal>
    </div>
    <div className="j-bridge" aria-hidden="true" />
  </section>;
}

function Couple() {
  return <section className="j-section j-couple deva">
    <Reveal className="j-mandap" />
    <Reveal className="j-couple-content">
    {ornament}
    <span className="j-eyebrow">{card.family}</span>
    <div className="j-couple-names">
      <div><small>वर</small><strong className={card.groom ? "" : "j-placeholder"}>{card.groom || "वर का नाम"}</strong></div>
      <span className="j-couple-amp" aria-hidden="true">&amp;</span>
      <div><small>वधू</small><strong className={card.bride ? "" : "j-placeholder"}>{card.bride || "वधू का नाम"}</strong></div>
    </div>
    <p className="j-couple-date">{card.dateLabel}</p>
  </Reveal></section>;
}

function Gallery() {
  const photos = card.photos || {};
  return <section className="j-section j-gallery deva">
    <Reveal className="j-section-heading">{ornament}<h2>हमारी यादें</h2></Reveal>
    <div className="j-gallery-grid">
      {[photos.main, ...Array.from({ length: 3 }, (_, i) => photos.gallery?.[i])].map((src, index) =>
        <Reveal className={`j-photo-frame ${index === 0 ? "featured" : ""}`} key={index} delay={index * 0.08}>
          {src ? <img loading="lazy" src={src} alt={`दूल्हा और दुल्हन का चित्र ${index + 1}`} /> :
            <span className="j-photo-empty" aria-hidden="true" />}
        </Reveal>)}
    </div>
  </section>;
}

function Events() {
  return <section className="j-section j-events deva">
    <Reveal className="j-section-heading">{ornament}<h2>शुभ विवाह कार्यक्रम</h2></Reveal>
    <div className="j-event-list">{card.events.map((event, index) =>
      <Reveal className="j-event" key={event.name} delay={(index % 2) * 0.08}>
        <div className="j-event-copy"><h3>{event.name}</h3><p>{event.day}<br />{event.date}</p></div>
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
  </Reveal>
  <img className="j-pond" loading="lazy" src="/a/elephant-pond.webp" alt="" />
  </section>;
}

export default function JainInvitation() {
  const sceneRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
  const [opening, setOpening] = useState(false);
  const [entered, setEntered] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (entered) return;
    window.scrollTo(0, 0);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [entered]);
  const open = () => {
    if (opening) return;
    if (reduced) { setEntered(true); return; }
    setOpening(true);
  };
  return <main>
    <div inert={!entered}>
    <Hero entered={entered} sceneRef={sceneRef} scrollYProgress={scrollYProgress} /><Invocation /><Events /><Couple /><Gallery />
    <Venue /><Baraat /><Countdown />
    </div>
    <AnimatePresence>{!entered && <Gate progress={scrollYProgress} opening={opening} onTap={open} onOpened={() => setEntered(true)} />}</AnimatePresence>
  </main>;
}
