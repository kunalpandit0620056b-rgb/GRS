import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/image.png";
import admin from "../assets/admin.png";
import register from "../assets/ragistration.png";
import user from "../assets/userlogin2.png";
import "./Home.css";

/* ---------- icons ---------- */
const paths = {
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9l2 2 4-4",
  clock: "M12 7v5l3 2M4 12a8 8 0 1 0 3-6.2M4 4v4h4",
  users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7 1a2.5 2.5 0 1 0 0-5M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6m1-5.5c2.6 0 5 1.6 5 4.5",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12l4 4",
  arrow: "M5 12h14m-6-6l6 6-6 6",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-2-11a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.6M12 17h.01",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  book: "M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zm18 0h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zm13 0h3v5h-3z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9c0-3.9 3.1-7 7-7s7 3.1 7 7",
  userplus: "M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 21c0-3.9 3.1-7 7-7m8-1v6m-3-3h6",
};
function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

/* ---------- data ---------- */
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Help & Support", href: "/help" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];
const HERO_POINTS = [
  { icon: "shield", text: ["Secure", "& Reliable"] },
  { icon: "clock", text: ["Quick", "Resolution"] },
  { icon: "users", text: ["Better", "Student Support"] },
];
const JOURNEY = [
  { step: "Step 1", title: "Submit", text: "Register, describe your issue and receive a reference ID." },
  { step: "Step 2", title: "Verification", text: "The Grievance Redressal Cell reviews it and routes it to the right office." },
  { step: "Step 3", title: "Action taken", text: "The concerned department acts, and you can track every update." },
  { step: "Step 4", title: "Resolved", text: "You receive the outcome, with the option to give feedback or escalate." },
];
const PORTALS = [
  { key: "admin", icon: "user", title: "Admin Login", text: "Manage & Resolve Grievances", button: "Login", link: "/admin-login", image: admin },
  { key: "register", icon: "userplus", title: "User Registration", text: "Create Your University Account", button: "Register", link: "/user-register", image: register },
  { key: "user", icon: "users", title: "User Login", text: "Track Your Complaints", button: "Login", link: "/user-login", image: user },
];
const FEATURES = [
  { icon: "shield", title: "Transparent Process", text: "Complete tracking system" },
  { icon: "bolt", title: "Faster Resolution", text: "Timely action on grievances" },
  { icon: "users", title: "Student Focused", text: "Your concerns matter" },
  { icon: "lock", title: "Secure Platform", text: "Your data is safe with us" },
];
const NOTICES = [
  { day: "29", month: "Oct", title: "Grievance Redressal Cell – Important Guidelines", isNew: true, href: "/notices/1" },
  { day: "24", month: "Oct", title: "Student Portal Maintenance (25 Oct 2026)", href: "/notices/2" },
  { day: "18", month: "Oct", title: "Instructions for Filing Grievances", href: "/notices/3" },
  { day: "12", month: "Oct", title: "Important Notice for All Students – Examination Form", href: "/notices/4" },
];
const QUICK_LINKS = [
  { icon: "doc", label: "Grievance Guidelines", href: "/guidelines" },
  { icon: "help", label: "FAQs", href: "/faqs" },
  { icon: "phone", label: "Contact Us", href: "/contact" },
  { icon: "book", label: "User Manual", href: "/user-manual" },
  { icon: "shield", label: "Privacy Policy", href: "/privacy-policy" },
  { icon: "headset", label: "Support", href: "/help" },
];

/* ================= scroll engine: ek hi rAF loop poore page ke liye ================= */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (v, a, b) => clamp((v - a) / (b - a));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
// section ki position ek baar naap kar cache; har frame layout nahi padhna padta
let metricsVer = 0;
const pin = (el) => {
  let m = el.__m;
  if (!m || m.v !== metricsVer) { const r = el.getBoundingClientRect(); m = el.__m = { top: r.top + window.scrollY, h: r.height, v: metricsVer }; }
  const vh = window.innerHeight, top = m.top - window.scrollY;
  return { p: clamp(-top / Math.max(1, m.h - vh)), rect: { top, bottom: top + m.h, height: m.h }, vh };
};
const subs = new Set();
let looping = false, raf = 0, lastT = 0, animating = false;
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
const tick = (t) => {                       // sirf tab chalta hai jab scroll/animation chal rahi ho
  raf = 0;
  const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 1 / 60; lastT = t;
  animating = false;
  subs.forEach((f) => f(t, dt));
  if (animating) wake(); else lastT = 0;
};
function useFrame(fn) {
  useEffect(() => {
    subs.add(fn);
    if (!looping) {
      looping = true;
      const bump = () => { metricsVer++; wake(); };
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("resize", bump); window.addEventListener("load", bump);
      if ("ResizeObserver" in window) new ResizeObserver(bump).observe(document.body);
    }
    wake();
    return () => subs.delete(fn);
  }, []); // eslint-disable-line
}

/* ================= HERO: LNMU logo -- scroll karte hi piche jata hai (halka, smooth) ================= */
const HERO_VH = 400;
const smooth = (t) => t * t * (3 - 2 * t);

function Hero() {
  const root = useRef(), scene = useRef(), obj = useRef(), ring = useRef();
  const t1 = useRef(), t2 = useRef(), intro = useRef();
  const hud = useRef(), clk = useRef(), cnt = useRef(), copy = useRef(), apron = useRef(), cue = useRef();
  const S = useRef({ lastP: -1 });

  const put = (e, y, s, o) => { e.style.transform = `translate3d(0,${y}vh,0) scale(${s})`; e.style.opacity = o; };

  useFrame((time, dt) => {
    const el = root.current, st = S.current; if (!el) return;
    const { p: raw, rect } = pin(el); if (rect.bottom < 0) return;
    st.sp = st.sp === undefined ? raw : st.sp + (raw - st.sp) * Math.min(1, dt * 8);   // naram scroll
    if (Math.abs(raw - st.sp) < 0.0002) st.sp = raw;
    if (st.sp !== raw) animating = true;
    const p = st.sp;
    if (Math.abs(p - st.lastP) < 0.00005) return; st.lastP = p;

    const e = smooth(range(p, 0, 0.5)), exit = range(p, 0.72, 1);
    // logo: bas ek layer -- piche jata hai, chhota aur halka hota hai
    obj.current.style.transform = `translate3d(0,${-e * 6}vh,${-e * 1500}px) rotateY(${-e * 22}deg)`;
    scene.current.style.opacity = 1 - e * 0.75;
    ring.current.style.transform = `rotateX(70deg) rotateZ(${p * 200}deg)`;

    const a = easeOut(range(p, 0.2, 0.32)), aOut = range(p, 0.5, 0.58);
    const b = easeOut(range(p, 0.56, 0.68)), bOut = range(p, 0.86, 0.94);
    put(t1.current, lerp(4, 0, a) - p * 6, lerp(0.94, 1, a), a * (1 - aOut));
    put(t2.current, lerp(4, 0, b) - p * 6, lerp(1.08, 1, b), b * (1 - bOut));
    const io = range(p, 0, 0.1);
    intro.current.style.opacity = 1 - io; intro.current.style.transform = `translate3d(0,${-io * 3}vh,0)`;
    cue.current.style.opacity = 1 - range(p, 0, 0.05);
    copy.current.style.opacity = easeOut(range(p, 0.62, 0.74)) * (1 - range(p, 0.82, 0.92));
    copy.current.style.pointerEvents = p > 0.66 && p < 0.88 ? "auto" : "none";
    hud.current.style.opacity = range(p, 0.02, 0.1) * (1 - range(p, 0.7, 0.8));
    const s = p * 5400, z = (n) => String(Math.floor(n)).padStart(2, "0");
    clk.current.textContent = `T+ ${z(s / 3600)}:${z((s % 3600) / 60)}:${z(s % 60)}`;
    cnt.current.textContent = `${Math.round(p * 100)}%`;
    apron.current.style.opacity = exit;
  });

  return (
    <section id="top" ref={root} className="cn-hero" style={{ height: `${HERO_VH}svh` }} aria-label="LNMU Grievance Portal">
      <div className="cn-pin">
        <div className="cn-sky" />
        <div ref={scene} className="cn-scene" aria-hidden="true">
          <div ref={obj} className="cn-obj">
            <div className="cn-halo" />
            <span ref={ring} className="cn-ring" />
            <img className="cn-face" src={logo} alt="" decoding="async" fetchPriority="high" />
          </div>
        </div>
        <div ref={intro} className="cn-intro">
          <p className="cn-hindi">ललित नारायण मिथिला विश्वविद्यालय</p>
          <p className="cn-lab">Lalit Narayan Mithila University · Grievance Portal</p>
        </div>
        <div className="cn-titles">
          <h1 ref={t1} className="cn-t1" style={{ opacity: 0 }}>YOUR VOICE</h1>
          <h2 ref={t2} className="cn-t1 cn-t2" style={{ opacity: 0 }}>OUR RESPONSIBILITY</h2>
          <p className="cn-lab sr">LNMU Grievance Portal · Darbhanga, Bihar</p>
        </div>
        <div ref={apron} className="cn-apron" />
        <div ref={cue} className="cn-cue" aria-hidden="true"><span className="cn-lab">Scroll to explore</span><span className="cn-bounce">↓</span></div>
        <div ref={copy} className="cn-copy" style={{ opacity: 0 }}>
          <span className="cn-badge"><i /> Lalit Narayan Mithila University</span>
          <p>Submit your grievances, track their progress and connect with the university through a secure digital platform.</p>
          <ul>{HERO_POINTS.map((h) => (<li key={h.icon}><Icon name={h.icon} size={26} /><span>{h.text[0]}<br />{h.text[1]}</span></li>))}</ul>
          <div className="cn-cta"><a className="cn-btn solid" href="/user-login">Raise a grievance <Icon name="arrow" size={14} /></a><a className="cn-btn" href="#journey">How it works</a></div>
        </div>
        <div ref={hud} className="cn-hud" aria-hidden="true" style={{ opacity: 0 }}>
          <div className="cn-brk" />
          <div className="tl"><p ref={clk}>T+ 00:00:00</p><s>Portal clock</s></div>
          <div className="tr"><p>Scroll <em ref={cnt}>0%</em></p><s>Progress</s></div>
          <div className="bl">Darbhanga · 26.15°N 85.89°E</div>
        </div>
      </div>
    </section>
  );
}

/* ================= JOURNEY: grievance ka safar scroll ke saath draw hota hai ================= */
const START = { cx: 230, cy: 320, r: 78 }, END = { cx: 985, cy: 300, r: 58 };
const R1 = 118;
const rad = (d) => (d * Math.PI) / 180;
const pt = (c, r, deg) => [c.cx + r * Math.cos(rad(deg)), c.cy + r * Math.sin(rad(deg))];
const f2 = (n) => n.toFixed(2);
const xy = ([x, y]) => `${f2(x)} ${f2(y)}`;
// full circle jo hamesha (c.cx, c.cy) ke center par rahta hai
const ring = (c, r, deg, extra = 0) => {
  let d = `M${xy(pt(c, r, deg))} A${r} ${r} 0 1 1 ${xy(pt(c, r, deg + 180))} A${r} ${r} 0 1 1 ${xy(pt(c, r, deg))}`;
  if (extra) d += ` A${r} ${r} 0 0 1 ${xy(pt(c, r, deg + extra))}`;
  return d;
};
const A0 = (Math.atan2(-96, -20) * 180) / Math.PI;       // ring me entry point
const LEGS = [
  ring(START, 118, -90, 56),                                                           // student ke gird ring
  `M${xy(pt(START, 118, -34))} C 520 40, 820 70, ${xy(pt(END, 98, A0))}`,              // safar
  ring(END, 98, A0),                                                                   // bahar ki ring (shield ke center par)
  `M${xy(pt(END, 98, A0))} L${xy(pt(END, 76, A0))} A76 76 0 1 1 ${xy(pt(END, 76, A0 + 180))} A76 76 0 1 1 ${xy(pt(END, 76, A0))}`, // andar ki ring
];
function Journey() {
  const root = useRef(), legRefs = useRef([]), cap = useRef(), days = useRef(), [leg, setLeg] = useState(0);
  const S = useRef({ lastP: -1, cur: 0 });
  useFrame(() => {
    const el = root.current; if (!el) return;
    const { p: raw, rect, vh } = pin(el); if (rect.bottom < 0 || rect.top > vh) return;
    const st = S.current; st.sp = st.sp === undefined ? raw : st.sp + (raw - st.sp) * 0.3;
    if (Math.abs(raw - st.sp) < 0.0002) st.sp = raw; if (st.sp !== raw) animating = true;
    const p = st.sp;
    if (Math.abs(p - st.lastP) < 0.00005) return; st.lastP = p;
    const u = range(p, 0.06, 0.92) * LEGS.length, s = clamp(Math.floor(u), 0, LEGS.length - 1);
    if (s !== S.current.cur) { S.current.cur = s; setLeg(s); }
    legRefs.current.forEach((path, i) => {
      const k = easeOut(clamp(u - i)); path.style.strokeDashoffset = String(1 - k);
      if (i === s) { const len = path.__len || (path.__len = path.getTotalLength()); const pt = path.getPointAtLength(len * k); cap.current.setAttribute("transform", `translate(${pt.x} ${pt.y})`); }
    });
    days.current.textContent = (easeOut(clamp(u - 1)) * 7).toFixed(1);
  });
  const cur = JOURNEY[leg];
  return (
    <section id="journey" ref={root} className="cn-journey" style={{ height: "380svh" }} aria-labelledby="journey-title">
      <div className="cn-pin cn-col">
        <div className="cn-jhead">
          <div><p className="cn-lab cn-eb">The journey</p><h2 id="journey-title" className="cn-h2">Your grievance, drawn as you scroll.</h2></div>
          <p className="cn-lab cn-dim">Days elapsed <b ref={days}>0.0</b> · typical, illustrative</p>
        </div>
        <div className="cn-svgwrap">
          <svg viewBox="0 0 1200 600" role="img" aria-label="Path of a grievance from submission to resolution, drawn in four steps.">
            <defs>
              <radialGradient id="gS"><stop offset=".6" stopColor="#6fb6ff" stopOpacity=".35" /><stop offset="1" stopColor="#6fb6ff" stopOpacity="0" /></radialGradient>
              <radialGradient id="gE"><stop offset=".6" stopColor="#f2c36b" stopOpacity=".4" /><stop offset="1" stopColor="#f2c36b" stopOpacity="0" /></radialGradient>
            </defs>
            <g fill="#fff">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 173) % 1200} cy={(i * 97) % 600} r={i % 7 === 0 ? 1.4 : 0.7} opacity={0.12 + ((i * 37) % 40) / 100} />)}</g>
            <circle cx={START.cx} cy={START.cy} r={START.r * 1.5} fill="url(#gS)" />
            <circle cx={START.cx} cy={START.cy} r={START.r} fill="#0b1a33" stroke="#6fb6ff" strokeWidth="2" />
            <g transform={`translate(${START.cx - 36} ${START.cy - 36}) scale(3)`} fill="none" stroke="#6fb6ff" strokeWidth="1.5" strokeLinecap="round"><path d={paths.user} /></g>
            <circle cx={END.cx} cy={END.cy} r={END.r * 1.5} fill="url(#gE)" />
            <circle cx={END.cx} cy={END.cy} r={END.r} fill="#1a1608" stroke="#f2c36b" strokeWidth="2" />
            <g transform={`translate(${END.cx - 30} ${END.cy - 30}) scale(2.5)`} fill="none" stroke="#f2c36b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths.shield} /></g>
            {LEGS.map((d, i) => <path key={"g" + i} d={d} fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="1.5" strokeDasharray="3 6" />)}
            {LEGS.map((d, i) => <path key={i} ref={(e) => (legRefs.current[i] = e)} d={d} pathLength={1} fill="none" stroke={i === 1 ? "#6fb6ff" : "#f2e6c9"} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset="1" />)}
            <g ref={cap} transform={`translate(${START.cx} ${START.cy - R1})`}><circle r="12" fill="#6fb6ff" opacity=".25" /><circle r="4.8" fill="#fff" /></g>
            <g fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="2" fill="#8b909b">
              <text x={START.cx} y={START.cy + START.r + 56} textAnchor="middle">STUDENT</text>
              <text x={END.cx} y={END.cy + END.r + 70} textAnchor="middle">RESOLUTION</text>
            </g>
          </svg>
        </div>
        <div className="cn-leg">
          <p className="cn-lab cn-eb">{cur.step} · {leg + 1}/{JOURNEY.length}</p>
          <div key={leg} className="cn-legin" aria-live="polite"><h3>{cur.title}</h3><p>{cur.text}</p></div>
          <div className="cn-seg" aria-hidden="true">{JOURNEY.map((_, i) => <span key={i} className={i <= leg ? "on" : ""} />)}</div>
        </div>
      </div>
    </section>
  );
}

/* ================= NOTICES: pinned reel, beech wala card focus mein ================= */
function Notices() {
  const root = useRef(), track = useRef(), cards = useRef([]), bar = useRef(), count = useRef(), S = useRef({ lastP: -1 });
  useFrame(() => {
    const el = root.current, tr = track.current; if (!el || !tr) return;
    const { p: raw, rect, vh } = pin(el); if (rect.bottom < 0 || rect.top > vh) return;
    const st = S.current; st.sp = st.sp === undefined ? raw : st.sp + (raw - st.sp) * 0.3;
    if (Math.abs(raw - st.sp) < 0.0002) st.sp = raw; if (st.sp !== raw) animating = true;
    const p = st.sp;
    if (Math.abs(p - st.lastP) < 0.00005) return; st.lastP = p;
    const vw = window.innerWidth, k = range(p, 0.04, 0.96);
    if (!st.m || st.m.v !== metricsVer) {          // card ki jagah ek baar naapo
      tr.style.transform = "none";
      st.m = { v: metricsVer, travel: Math.max(0, tr.offsetLeft + tr.scrollWidth - vw * 0.94), cx: cards.current.map((c) => { const r = c.getBoundingClientRect(); return r.left + r.width / 2; }) };
    }
    const travel = st.m.travel;
    tr.style.transform = `translate3d(${-k * travel}px,0,0)`;
    let near = 0, best = 1e9;
    cards.current.forEach((c, i) => {
      const off = (st.m.cx[i] - k * travel - vw * 0.62) / vw, a = clamp(Math.abs(off) * 1.6);
      c.style.opacity = 1 - a * 0.55; c.style.transform = `scale(${1 - a * 0.07})`;
      if (Math.abs(off) < best) { best = Math.abs(off); near = i; }
    });
    bar.current.style.transform = `scaleX(${k})`; count.current.textContent = `0${near + 1}`;
  });
  return (
    <section id="notices" ref={root} className="cn-log" style={{ height: "320svh" }} aria-labelledby="notices-title">
      <div className="cn-pin cn-logrow">
        <div className="cn-loghead">
          <p className="cn-lab cn-eb">Notice board</p>
          <h2 id="notices-title" className="cn-h2">Latest notices.</h2>
          <p className="cn-dim cn-hide-m">Guidelines, maintenance windows and exam updates — in one reel.</p>
          <div className="cn-lab cn-dim cn-hide-m cn-ctr" aria-hidden="true"><span><b ref={count}>01</b> / 0{NOTICES.length}</span><span className="cn-bar"><i ref={bar} /></span></div>
        </div>
        <ol ref={track} className="cn-track">
          {NOTICES.map((n, i) => (
            <li key={n.title} ref={(e) => (cards.current[i] = e)}>
              <a href={n.href} className={`cn-note n${i}`}>
                <span className="cn-bigday" aria-hidden="true">{n.day}</span>
                <span className="cn-nmeta"><span className="cn-chip">{n.month} 2026</span>{n.isNew && <em className="cn-new">New</em>}</span>
                <strong>{n.title}</strong>
                <span className="cn-read">Read notice <Icon name="arrow" size={14} /></span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */
function Home() {
  const [booting, setBooting] = useState(true), [ready, setReady] = useState(false), [menu, setMenu] = useState(false), [refId, setRefId] = useState("");
  const page = useRef();
  const lite = typeof navigator !== "undefined" && (navigator.hardwareConcurrency || 8) <= 4;
  useEffect(() => { const t = setTimeout(() => setBooting(false), 2200); return () => clearTimeout(t); }, []);
  useEffect(() => {
    setReady(true);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    page.current.querySelectorAll("[data-reveal]").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  const tilt = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = e.currentTarget, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--ry", `${(x - 0.5) * 14}deg`); c.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    c.style.setProperty("--gx", `${x * 100}%`); c.style.setProperty("--gy", `${y * 100}%`);
  };
  const untilt = (e) => { e.currentTarget.style.setProperty("--ry", "0deg"); e.currentTarget.style.setProperty("--rx", "0deg"); };
  const handleTrack = (e) => {
    e.preventDefault(); const id = refId.trim(); if (!id) return;
    window.location.href = `/track-grievance?ref=${encodeURIComponent(id)}`; // apne route ke hisaab se badal lena
  };

  return (
    <div className={`home-page cn${ready ? " is-ready" : ""}${lite ? " lite" : ""}`} ref={page}>
      {booting && (
        <div className="grs-boot" role="status" aria-label="Loading LNMU grievance portal">
          <img src={logo} alt="LNMU logo" /><h1>LNMU</h1><p>Grievance Redressal System</p><div className="boot-loader"><span /></div>
        </div>
      )}

      <header className="cn-header">
        <a className="cn-brand" href="/" aria-label="Lalit Narayan Mithila University home"><img src={logo} alt="LNMU logo" /><span>LNMU<small>Grievance Portal</small></span></a>
        <nav className="cn-nav" aria-label="Main navigation">
          {NAV.map((n) => <a key={n.label} href={n.href} className="cn-lab">{n.label}</a>)}
          <a href="/user-login" className="cn-lab cn-navbtn">Raise a grievance</a>
        </nav>
        <button type="button" className="cn-menubtn cn-lab" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>{menu ? "Close" : "Menu"}</button>
        <div className={`cn-menu${menu ? " open" : ""}`} {...(menu ? {} : { inert: "" })}>
          {NAV.map((n, i) => <a key={n.label} href={n.href} onClick={() => setMenu(false)}><span className="cn-lab cn-eb">0{i + 1}</span>{n.label}</a>)}
        </div>
      </header>

      <Hero />
      <Journey />
      <Notices />

      <main className="cn-main">
        <section className="cn-sec" aria-labelledby="portals-title">
          <div data-reveal><p className="cn-lab cn-eb">Portals</p><h2 id="portals-title" className="cn-h2">Choose your entry.</h2></div>
          <div className="cn-cards" data-reveal>
            {PORTALS.map((p) => (
              <article key={p.key} className={`cn-card c-${p.key}`} onPointerMove={tilt} onPointerLeave={untilt}>
                <img className="cn-art" src={p.image} alt="" />
                <span className="cn-cicon"><Icon name={p.icon} size={22} /></span>
                <h3>{p.title}</h3><p>{p.text}</p>
                <a className="cn-btn solid" href={p.link}>{p.button} <Icon name="arrow" size={14} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="cn-sec cn-trk" aria-labelledby="track-title">
          <div data-reveal>
            <p className="cn-lab cn-eb">Track</p><h2 id="track-title" className="cn-h2">Track your grievance.</h2>
            <p className="cn-dim cn-lead">Already submitted a grievance? Check the latest status using your reference ID.</p>
            <form onSubmit={handleTrack} className="cn-form">
              <input type="text" value={refId} onChange={(e) => setRefId(e.target.value)} placeholder="Enter Grievance / Reference ID" aria-label="Grievance reference ID" />
              <button type="submit" className="cn-btn solid">Check Status <Icon name="arrow" size={14} /></button>
            </form>
          </div>
          <ul className="cn-feats" data-reveal>
            {FEATURES.map((f) => (<li key={f.title} className="cn-bk"><Icon name={f.icon} size={24} /><strong>{f.title}</strong><small>{f.text}</small></li>))}
          </ul>
        </section>

        <section className="cn-sec" aria-labelledby="quick-title">
          <div data-reveal><p className="cn-lab cn-eb">Help</p><h2 id="quick-title" className="cn-h2">Quick links & help.</h2></div>
          <div className="cn-quick" data-reveal>
            {QUICK_LINKS.map((q) => (<a key={q.label} href={q.href}><span><Icon name={q.icon} size={20} /></span>{q.label}</a>))}
          </div>
        </section>
      </main>

      <footer className="cn-footer">
        <div className="cn-fbrand"><img src={logo} alt="LNMU logo" /><div><strong>Lalit Narayan Mithila University</strong><span>Darbhanga, Bihar</span></div></div>
        <div className="cn-fcenter">
          <p>© {new Date().getFullYear()} Lalit Narayan Mithila University. All rights reserved.</p>
          <nav aria-label="Footer links"><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms & Conditions</a><a href="/help">Help & Support</a></nav>
        </div>
        <div className="cn-social" aria-label="Social media">
          <a href="#facebook" aria-label="Facebook">f</a><a href="#x" aria-label="X">𝕏</a><a href="#instagram" aria-label="Instagram">◎</a><a href="#youtube" aria-label="YouTube">▶</a>
        </div>
        <p className="cn-motto"><i>Education</i> | <i>Equity</i> | <i>Excellence</i></p>
        <p className="cn-credit">Designed & Developed by <b>KUNAL</b></p>
      </footer>
    </div>
  );
}

export default Home;