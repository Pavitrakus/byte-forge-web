import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Users, Trophy, Calendar, MapPin, ChevronDown, Star, X, Gift, CloudLightning, Rocket, Lock, ShieldCheck, Flame } from 'lucide-react';
import PageTransition from '../components/PageTransition';

import '../prompthus.css';
import '../prompthus2.css';

/* ─── animation config ─── */
const ease = [0.16, 1, 0.3, 1] as const;
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fadeUp = { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } };

/* ─── hooks ─── */
function useReveal(margin = '-100px') {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: margin as any });
  return { ref, inView };
}

function useMouseGlow() {
  return (e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  };
}

/* ═══════════════════════════════════════════
   HERO — full-viewport, layered parallax
   ═══════════════════════════════════════════ */
function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, -180]);
  const y2 = useTransform(scrollY, [0, 800], [0, -90]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.94]);

  return (
    <section className="ph-hero">
      <div className="ph-hero-grain" />
      <div className="ph-hero-grid" />

      {/* mandala bg layer */}
      <motion.div style={{ y: y2, opacity: heroOpacity }} className="ph-mandala-wrap">
        <img src="/prompthus/mandala.png" alt="" className="ph-mandala-img" />
      </motion.div>

      {/* main content */}
      <motion.div style={{ y: y1, scale }} className="ph-hero-inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="ph-badge"
        >
          <span className="ph-badge-dot" />
          applications open may 7, 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
          className="ph-hero-title"
        >
          <span className="ph-t-stroke">pr</span>
          <span className="ph-t-fire">ø</span>
          <span className="ph-t-stroke">mpthus</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="ph-hero-sub"
        >
          an AI hackathon by ByteForge — Lucknow, July 2026
        </motion.p>

        {/* stat strip */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="ph-stats"
        >
          {[
            ['350', 'builders selected'],
            ['$7K', 'prize pool'],
            ['20', 'creators on ground'],
            ['∞', 'real investors'],
          ].map(([val, label]) => (
            <motion.div key={label} variants={fadeUp} className="ph-stat">
              <span className="ph-stat-num">{val}</span>
              <span className="ph-stat-lbl">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* cta pair */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.8 }}
          className="ph-hero-actions"
        >
          <div className="ph-cta-group" style={{ display: 'flex', alignItems: 'center' }}>
            <button
              disabled
              className="ph-cta-fill"
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            >
              <Lock size={18} />
              <span>unlocks may 7</span>
            </button>
          </div>
          <a href="#ph-about" className="ph-cta-outline">
            <span>learn more</span>
            <ChevronDown size={18} />
          </a>
        </motion.div>
      </motion.div>

      {/* skyline */}
      <motion.div style={{ opacity: heroOpacity }} className="ph-skyline">
        <img src="/prompthus/buildings.png" alt="" className="ph-skyline-img" />
        <div className="ph-skyline-fade" />
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   MARQUEE — infinite scroll ticker
   ═══════════════════════════════════════════ */
function Marquee() {
  const words = [
    'prompt the future', '✦', '350 builders', '✦',
    '$7,000 prize pool', '✦', 'lucknow 2026', '✦',
    'real investors', '✦', 'byteforge × orca', '✦',
  ];
  return (
    <div className="ph-marquee">
      <div className="ph-marquee-rail">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className={w === '✦' ? 'ph-mq-sep' : 'ph-mq-word'}>{w}</span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ABOUT — asymmetric two-column
   ═══════════════════════════════════════════ */
function AboutSection() {
  const { ref, inView } = useReveal();
  return (
    <section id="ph-about" className="ph-sec" ref={ref}>
      <div className="ph-wrap">
        <div className="ph-about-grid">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease }}
          >
            <span className="ph-tag-label">origin</span>
            <h2 className="ph-heading">
              what is<br /><em>prompthus?</em>
            </h2>
            <div className="ph-accent-bar" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease, delay: 0.15 }}
            className="ph-about-content"
          >
            <p className="ph-text-xl ph-gradient-text" style={{ fontSize: '1.6rem', fontWeight: 600, color: 'var(--ph-text)', marginBottom: '1.5rem', lineHeight: 1.4 }}>
              Prometheus stole fire from the gods. A prompt is the new fire.
            </p>
            <p className="ph-text-lg">
              We are not just hosting another standard university hackathon. Prompthus is an elite 48-hour crucible designed specifically for the top 1% of AI builders in India.
            </p>
            <p className="ph-text">
              We provide the APIs, the compute, and the investors. You bring the vision. 
              No ceremonial judges, no meaningless certificates. If you build something that solves a real problem, you walk out with real capital, intense media coverage, and the exact network you need to scale.
            </p>
            <div className="ph-pills" style={{ marginTop: '2.5rem', gap: '1rem' }}>
              {['Zero Entry Fee', 'Pre-Seed Opportunities', 'Hardware Access', 'Global API Access'].map((t) => (
                <span key={t} className="ph-pill" style={{ fontSize: '0.95rem', padding: '0.6rem 1.2rem' }}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FORMAT — two round cards
   ═══════════════════════════════════════════ */
function FormatSection() {
  const { ref, inView } = useReveal();
  const handleMouse = useMouseGlow();

  const rounds = [
    {
      num: '01', title: 'The Application', date: 'Opens May 7, 2026',
      icon: <Calendar size={24} />,
      items: [
        'Fill the form — who you are, what problem you solve, why AI is the answer',
        'No working prototype needed. No team needed. No prior experience required.',
        'Film an optional video and tag @ORCA @ByteForge @PaXus on any platform',
        'Top 350 selected and notified directly via email',
      ],
    },
    {
      num: '02', title: 'The Finale', date: 'July 2026 — Lucknow',
      icon: <MapPin size={24} />,
      items: [
        '350 builders in one room — full day event',
        'Build, present, and pitch in front of active investors',
        'Judging is not ceremonial — these people write checks',
        '20 creators documenting every moment live',
      ],
    },
  ];

  return (
    <section className="ph-sec" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
        >
          <span className="ph-tag-label">format</span>
          <h2 className="ph-heading">the two<br /><em>rounds</em></h2>
        </motion.div>

        <div className="ph-rounds">
          {rounds.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 80 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease, delay: i * 0.15 }}
              className="ph-round"
              onMouseMove={handleMouse}
            >
              <div className="ph-round-ghost">{r.num}</div>
              <div className="ph-round-top">
                <span className="ph-round-icon">{r.icon}</span>
                <div>
                  <h3 className="ph-round-name">{r.title}</h3>
                  <span className="ph-round-date">{r.date}</span>
                </div>
              </div>
              <ul className="ph-round-items">
                {r.items.map((item, j) => (
                  <li key={j}><span className="ph-bullet">—</span>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   TIMELINE — horizontal scroll-progress
   ═══════════════════════════════════════════ */
function TimelineSection() {
  const { ref, inView } = useReveal();

  const milestones = [
    { date: 'May 7, 2026', label: 'Applications Open', active: true },
    { date: 'TBA', label: 'Application Deadline', active: false },
    { date: 'TBA', label: 'Top 350 Notified', active: false },
    { date: 'July 2026', label: 'Grand Finale — Lucknow', active: false },
  ];

  return (
    <section className="ph-sec ph-sec--alt" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
        >
          <span className="ph-tag-label">schedule</span>
          <h2 className="ph-heading">full<br /><em>timeline</em></h2>
        </motion.div>

        <div className="ph-tl">
          {/* horizontal track */}
          <div className="ph-tl-track">
            <motion.div 
              initial={{ scaleX: 0 }} 
              animate={inView ? { scaleX: 1 } : {}} 
              transition={{ duration: 1.5, ease, delay: 0.2 }}
              className="ph-tl-track-fill" 
            />
          </div>

          <div className="ph-tl-nodes">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease, delay: 0.3 + (i * 0.1) }}
                className={`ph-tl-node ${m.active ? 'is-now' : ''}`}
              >
                <div className="ph-tl-dot-wrap">
                  <div className="ph-tl-dot" />
                  {m.active && <div className="ph-tl-pulse" />}
                </div>
                <div className="ph-tl-card">
                  <span className="ph-tl-idx">0{i + 1}</span>
                  <span className="ph-tl-date">{m.date}</span>
                  <h4 className="ph-tl-label">{m.label}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   STAKES — bento grid
   ═══════════════════════════════════════════ */
function StakesSection() {
  const { ref, inView } = useReveal();
  const handleMouse = useMouseGlow();
  
  const cards = [
    { icon: <Trophy size={32} />, title: '$7,000 Prize Pool', desc: 'Cash, cloud credits, and partner rewards. Not participation trophies.' },
    { icon: <Users size={32} />, title: 'Face-to-Face Investors', desc: 'Active investors on the judging panel. Not introductions — in the room, right then.' },
    { icon: <Gift size={32} />, title: 'Exclusive Merch Drops', desc: 'Premium heavy-weight hoodies, customized mechanical keyboards, and top-tier sponsor swag.' },
    { icon: <CloudLightning size={32} />, title: 'Cloud & API Access', desc: 'Thousands in AWS/GCP credits, OpenAI API tiers, and enterprise tooling for all finalists.' },
    { icon: <Rocket size={32} />, title: 'Incubation Fast-Track', desc: 'Direct interview fast-tracks with top accelerators and VC firms for winning teams.' },
    { icon: <Star size={32} />, title: '20 Creator Docs', desc: "India's top tech/startup creators documenting every pitch to hundreds of thousands." },
    { icon: <ShieldCheck size={32} />, title: 'Zero-BS Mentorship', desc: 'Skip the generic advice. Get brutal, honest feedback directly from founders who have scaled past $10M ARR.' },
    { icon: <Flame size={32} />, title: 'Global Stage Pitch', desc: 'The top 3 pitches will be recorded and sent to an international syndicate of early-stage deep-tech investors.' },
  ];

  return (
    <section className="ph-sec" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
        >
          <span className="ph-tag-label">stakes</span>
          <h2 className="ph-heading">what's<br /><em>at stake</em></h2>
        </motion.div>
        
        <div className="ph-bento" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease, delay: i * 0.12 }}
              className="ph-bento-card"
              onMouseMove={handleMouse}
            >
              <div className="ph-bento-icon">{c.icon}</div>
              <h3 className="ph-bento-title">{c.title}</h3>
              <p className="ph-bento-desc">{c.desc}</p>
              <div className="ph-bento-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   PARTNERS / ORGANIZED BY
   ═══════════════════════════════════════════ */
function PartnersSection() {
  const { ref, inView } = useReveal();

  return (
    <section className="ph-sec ph-sec--alt" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
          style={{ textAlign: 'center', marginBottom: 0 }}
        >
          <span className="ph-tag-label">organized by</span>
          <div style={{ marginTop: '2.5rem' }}>
            <h2 style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(4.5rem, 12vw, 12rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 0.9,
              textTransform: 'lowercase',
              color: 'var(--ph-text)',
              margin: 0
            }}>
              byteforge<span style={{ color: 'var(--ph-accent)' }}>.</span>
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   GALLERY — Infinite Marquee + Lightbox
   ═══════════════════════════════════════════ */
const galleryImages = [
  { src: '/prompthus/1719418930902.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/GirlsHackathon2023.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG-3633.webp', alt: 'Prompthus event' },
  { src: '/prompthus/IMG20260321191845.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0212.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0244.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0288.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0301.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0316.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_0493.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_20260301_134208.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3842.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3845.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3860.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3886.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3888.JPG', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_3896.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_4111.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_4127.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/IMG_4269.jpg', alt: 'Prompthus event' },
  { src: '/prompthus/Screenshot%202026-04-24%20232152.png', alt: 'Prompthus event' },
  { src: '/prompthus/adrenalan-2018-hackathon.avif', alt: 'Prompthus event' },
  { src: '/prompthus/assemble.webp', alt: 'Prompthus event' },
  { src: '/prompthus/hack1.webp', alt: 'Prompthus event' },
  { src: '/prompthus/image1.suPa1dlN_Z108fio.webp', alt: 'Prompthus event' },
];

function GallerySection() {
  const { ref, inView } = useReveal();
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="ph-sec" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
        >
          <span className="ph-tag-label">proof of work</span>
          <h2 className="ph-heading">see the<br /><em>past</em></h2>
          <p className="ph-sub-note">execron 1.0 buildfest — iit kanpur</p>
        </motion.div>
      </div>

      <div className="ph-gallery-section">
        <div className="ph-gallery-marquee">
          {/* Tripled for infinite smooth scroll effect */}
          {[...galleryImages, ...galleryImages, ...galleryImages].map((img, i) => (
            <div
              key={i}
              className="ph-gallery-card"
              onClick={() => setLightbox(img.src)}
            >
              <img src={img.src} alt={img.alt} className="ph-gallery-img" loading="lazy" />
              <div className="ph-gallery-hover">
                <span className="ph-gallery-title">View</span>
                <div className="ph-gallery-icon">
                  <ArrowUpRight size={20} strokeWidth={3} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="ph-lightbox"
            onClick={() => setLightbox(null)}
          >
            <button className="ph-lb-close" onClick={() => setLightbox(null)}>
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              src={lightbox}
              alt=""
              className="ph-lb-img"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FAQ SECTION
   ═══════════════════════════════════════════ */
function FAQSection() {
  const { ref, inView } = useReveal();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Who is eligible to apply?",
      a: "School and college students anywhere in India. You do not need a finished product or an existing team to apply."
    },
    {
      q: "Do I need to be a developer?",
      a: "No. We're looking for problem solvers. Whether you code, design, or understand prompt engineering, as long as you have a clear vision of how AI solves a real problem, you should apply."
    },
    {
      q: "Is travel to Lucknow covered?",
      a: "We currently do not cover travel expenses. However, selected participants will be provided with full access, food, and resources during the event, alongside networking opportunities with real investors."
    },
    {
      q: "What do you mean by 'real investors'?",
      a: "Our judging panel consists of active angel investors and VCs who write actual checks. This isn't just for a certificate—it's a platform to get real funding."
    },
    {
      q: "Do I need a working prototype for round 1?",
      a: "No. Round 1 requires clarity of thought, a real problem statement, and an understanding of how AI is the answer. The building happens in Round 2."
    }
  ];

  return (
    <section className="ph-sec ph-sec--alt" ref={ref}>
      <div className="ph-wrap">
        <div className="ph-who-grid">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease }}
          >
            <span className="ph-tag-label">faq</span>
            <h2 className="ph-heading">got<br /><em>questions?</em></h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease, delay: 0.15 }}
            className="ph-faq-list"
          >
            {faqs.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div key={i} className={`ph-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button className="ph-faq-q" onClick={() => setOpenIdx(isOpen ? null : i)}>
                    <span>{faq.q}</span>
                    <ChevronDown size={20} className={`ph-faq-icon ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="ph-faq-a-wrap"
                      >
                        <div className="ph-faq-a">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════════ */
function FinalCTA() {
  const { ref, inView } = useReveal();
  return (
    <section className="ph-final" ref={ref}>
      <div className="ph-final-glow" />
      <div className="ph-wrap ph-final-inner">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.2, ease }}
          className="ph-final-content"
        >
          <span className="ph-tag-label">350 spots. thousands of applicants.</span>
          <h2 className="ph-final-title">
            one day that could<br />
            <em>change everything</em><br />
            you're building.
          </h2>
          <div className="ph-final-actions">
            <button
              disabled
              className="ph-cta-fill ph-cta-fill--lg"
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            >
              <Lock size={22} />
              <span>unlocks may 7</span>
            </button>
            <p className="ph-final-note">applications open may 7, 2026</p>
          </div>
          <p className="ph-final-footer">
            Prompthus is organized by ByteForge in partnership with ORCA.<br />
            For sponsorship, creator, or media inquiries — contact the team directly.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   JUDGING CRITERIA
   ═══════════════════════════════════════════ */
function JudgingSection() {
  const { ref, inView } = useReveal();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const criteria = [
    {
      title: 'Problem Understanding & Relevance',
      weight: '10%',
      desc: 'The project must demonstrate a clear, well-researched understanding of the problem it is solving. Judges will assess whether the team has identified a genuine gap — particularly in areas such as accessibility, digital safety, user wellbeing, healthcare awareness, or productivity — and whether the solution is meaningfully matched to that problem.',
      sub: 'Strong score requires more than a vague problem statement. The team must show evidence of thinking about who the user is, why the problem matters, and why existing solutions fall short.',
      score: [
        '9–10: Problem is specific, well-articulated, and backed by real context/data',
        '6–8: Problem is clear and relevant but lacks depth of research',
        '3–5: Problem is generic or loosely defined',
        '0–2: Problem is unclear, irrelevant, or not addressed'
      ]
    },
    {
      title: 'Technical Implementation',
      weight: '25%',
      desc: 'Evaluates the quality, depth, and efficiency of the actual build. Judges will review code quality, system architecture, workflow design, use of relevant APIs and frameworks, and how well the technical choices serve the product\'s purpose.',
      sub: 'Accepted frameworks: OpenAI API, LangChain, Hugging Face, FastAPI, Next.js, Firebase, Supabase, etc. Stability matters — a working demo that handles edge cases beats an ambitious build that breaks.',
      score: [
        '9–10: Clean architecture, efficient implementation, handles edge cases',
        '6–8: Functional build with minor technical gaps',
        '3–5: Partially functional, over-reliance on boilerplate',
        '0–2: Non-functional, heavily incomplete'
      ]
    },
    {
      title: 'AI and Generative Model Integration',
      weight: '25%',
      desc: 'AI must be central to the project, not decorative. Judges will assess the depth and thoughtfulness of how AI is used — including text generation, image generation, summarization, classification, moderation, reasoning, RAG, or multimodal capabilities.',
      sub: 'Beyond capability, judges evaluate accuracy, reliability, and ethical implications (bias, hallucination handling, data privacy).',
      score: [
        '9–10: AI is core, deeply integrated, reliable, ethical considerations addressed',
        '6–8: AI is meaningfully used but integration has gaps or surface-level ethics',
        '3–5: AI is present but peripheral, or reliability is poor',
        '0–2: AI is absent, cosmetic, or misrepresented'
      ]
    },
    {
      title: 'Innovation, Creativity and Societal Value',
      weight: '20%',
      desc: 'Assesses originality relative to what already exists, and how meaningful the potential impact is. Applying familiar tech in genuinely novel contexts or addressing underserved populations scores highly.',
      sub: 'Societal value means making something meaningfully better for real people (e.g. learning outcomes, financial access, digital safety, productivity).',
      score: [
        '9–10: Highly original concept with clear, specific, credible societal value',
        '6–8: Creative approach with some novelty, plausible impact',
        '3–5: Derivative idea with limited differentiation',
        '0–2: No meaningful originality or societal relevance'
      ]
    },
    {
      title: 'Presentation, UX and Documentation',
      weight: '20%',
      desc: 'Product must be presentable to a non-technical audience. Evaluates clarity/flow of the live demo, UI intuitiveness, and supporting documentation (architecture diagram, code summary, ethical statement).',
      sub: 'A polished interface and clear communication often separate projects that can go to market from simple proofs of concept.',
      score: [
        '9–10: Compelling demo, intuitive UI, complete/thoughtful documentation',
        '6–8: Covers core product well, functional UI, mostly complete docs',
        '3–5: Unclear demo, significant UI friction, sparse docs',
        '0–2: No meaningful demo, unusable interface, or no docs'
      ]
    }
  ];

  return (
    <section className="ph-sec" ref={ref}>
      <div className="ph-wrap">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="ph-sec-header"
        >
          <span className="ph-tag-label">evaluation</span>
          <h2 className="ph-heading">judging<br /><em>criteria</em></h2>
        </motion.div>

        <div className="ph-judging-accordion" style={{ marginTop: '4rem' }}>
          {criteria.map((crit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease }}
              className={`ph-jc-item ${activeIdx === i ? 'active' : ''}`}
              onClick={() => setActiveIdx(activeIdx === i ? null : i)}
            >
              <div className="ph-jc-header">
                <div className="ph-jc-title-wrap">
                  <span className="ph-jc-num">0{i + 1}</span>
                  <h3 className="ph-jc-title">{crit.title}</h3>
                </div>
                <div className="ph-jc-weight-wrap">
                  <span className="ph-jc-weight">{crit.weight}</span>
                  <ChevronDown className={`ph-jc-icon ${activeIdx === i ? 'open' : ''}`} size={20} />
                </div>
              </div>
              <AnimatePresence>
                {activeIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="ph-jc-content"
                  >
                    <div className="ph-jc-content-inner">
                      <p className="ph-jc-desc">{crit.desc}</p>
                      <p className="ph-jc-sub">{crit.sub}</p>
                      <div className="ph-jc-scores">
                        <span className="ph-jc-scores-label">Scoring Guide:</span>
                        <ul>
                          {crit.score.map((s, j) => (
                            <li key={j}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="ph-jc-footer-note"
          >
            <p><strong>Tie-Breaking:</strong> In the event of tied scores, judges will prioritize Criterion 3 first, then 4, then 2.</p>
            <p><strong>Note:</strong> Final scores are averaged across all panel members. Any conflict of interest results in recusal.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════
   ROOT PAGE EXPORT
   ═══════════════════════════════════════════ */
export default function Prompthus() {
  useEffect(() => {
    document.title = 'Prompthus — An AI Hackathon by ByteForge';
  }, []);

  return (
    <PageTransition>
      <div className="ph-root">
        <HeroSection />
        <Marquee />
        <AboutSection />
        <FormatSection />
        <JudgingSection />
        <TimelineSection />
        <StakesSection />
        <PartnersSection />
        <GallerySection />
        <FAQSection />
        <FinalCTA />
      </div>
    </PageTransition>
  );
}
