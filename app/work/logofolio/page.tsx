'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { NavFloating } from '@/components/sections/nav-floating';
import { Footer } from '@/components/sections/footer';

type Tile = {
  name: string;
  src: string;
  col: string; // grid-column
  row: string; // grid-row
};

// 8 logos en un bento de 4 columnas x 3 filas
const TILES: Tile[] = [
  { name: 'Peninsula Studio', src: '/projects/logofolio/peninsula.jpg', col: '1 / span 2', row: '1 / span 2' },
  { name: 'Willo', src: '/projects/logofolio/willo.jpg', col: '3', row: '1' },
  { name: 'area.lab', src: '/projects/logofolio/area-lab.jpg', col: '4', row: '1' },
  { name: 'Emerald Clinical Trials', src: '/projects/logofolio/emerald.jpg', col: '3 / span 2', row: '2' },
  { name: 'Maya', src: '/projects/logofolio/maya.jpg', col: '1', row: '3' },
  { name: 'Arcture', src: '/projects/logofolio/arcture.jpg', col: '2', row: '3' },
  { name: 'Wild Wave', src: '/projects/logofolio/wild-wave.jpg', col: '3', row: '3' },
  { name: 'Kenti', src: '/projects/logofolio/kenti.jpg', col: '4', row: '3' },
];

export default function LogofolioPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lg-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.lg-reveal').forEach((el) => observer.observe(el));
    setTimeout(() => {
      document.querySelectorAll('.lg-hero .lg-reveal').forEach((el) => el.classList.add('lg-visible'));
    }, 100);
    // Botón Back fijo: cambia de color según el fondo que tiene debajo
    const backEl = document.querySelector('.lg-back');
    const setBackTheme = () => {
      let theme = 'dark';
      document.querySelectorAll('[data-nav-theme]').forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom > 110) theme = sec.getAttribute('data-nav-theme') || 'dark';
      });
      backEl?.classList.toggle('lg-back--light', theme !== 'dark');
    };
    setBackTheme();
    window.addEventListener('scroll', setBackTheme, { passive: true });
    window.addEventListener('resize', setBackTheme);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', setBackTheme);
      window.removeEventListener('resize', setBackTheme);
    };
  }, []);

  return (
    <>
      <NavFloating />
      <main>
        <style>{`
          .lg-reveal { opacity:0; transform:translateY(28px); transition:opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 700ms cubic-bezier(0.16,1,0.3,1); }
          .lg-reveal.lg-visible { opacity:1; transform:translateY(0); }
          .lg-d1{transition-delay:100ms} .lg-d2{transition-delay:200ms} .lg-d3{transition-delay:300ms}

          .lg-hero { background:#0a0a0a; color:#f0f2e9; padding:120px 64px 72px; }
          .lg-back { display:inline-flex; align-items:center; gap:8px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; text-decoration:none; color:rgba(240,242,233,0.45); margin-bottom:48px; transition:color 250ms ease; }
          .lg-back:hover { color:#d3fa53; }
          .lg-back svg { width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2; transition:transform 250ms ease; }
          .lg-back:hover svg { transform:translateX(-3px); }
          .lg-eyebrow { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.4); display:flex; align-items:center; gap:10px; margin-bottom:32px; }
          .lg-eyebrow::before { content:''; width:6px; height:6px; background:#d3fa53; border-radius:50%; display:inline-block; }
          .lg-title { font-family:'Archivo Black',sans-serif; font-size:clamp(56px,10vw,160px); line-height:0.9; letter-spacing:-0.03em; text-transform:uppercase; }
          .lg-title em { font-style:normal; color:#d3fa53; }
          .lg-meta { display:flex; flex-wrap:wrap; border-top:1px solid rgba(240,242,233,0.1); margin-top:56px; }
          .lg-meta-item { flex:1; min-width:140px; padding:24px 0; }
          .lg-meta-label { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.35); margin-bottom:8px; }
          .lg-meta-value { font-size:14px; font-weight:500; }

          .lg-section { background:#f0f2e9; color:#0a0a0a; padding:96px 64px 120px; }
          .lg-bento { display:grid; grid-template-columns:repeat(4,1fr); grid-auto-rows:clamp(160px,18vw,260px); gap:16px; }
          .lg-tile { position:relative; border-radius:8px; overflow:hidden; display:flex; align-items:center; justify-content:center; padding:32px; transition:transform 500ms cubic-bezier(0.16,1,0.3,1); }
          .lg-tile:hover { transform:scale(0.985); }
          .lg-tile--lime  { background:#d3fa53; color:rgba(10,10,10,0.35); }
          .lg-tile--dark  { background:#0a0a0a; color:rgba(240,242,233,0.3); }
          .lg-tile--cream { background:#e4e7da; color:rgba(10,10,10,0.3); }
          .lg-tile--white { background:#fff; color:rgba(10,10,10,0.25); }
          .lg-tile img { max-width:70%; max-height:70%; object-fit:contain; transition:transform 600ms cubic-bezier(0.16,1,0.3,1); }
          .lg-tile:hover img { transform:scale(1.06); }
          .lg-ph { display:flex; flex-direction:column; align-items:center; gap:10px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; }
          .lg-ph svg { width:24px; height:24px; stroke:currentColor; fill:none; stroke-width:1.2; }
          .lg-num { position:absolute; top:16px; left:20px; font-family:var(--font-geist-mono,monospace); font-size:10px; letter-spacing:0.14em; opacity:0.7; }

          .lg-next { display:block; padding:80px 64px; background:#d3fa53; text-decoration:none; color:#0a0a0a; position:relative; overflow:hidden; transition:background 300ms ease; }
          .lg-next:hover { background:#c5f040; }
          .lg-next-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:16px; }
          .lg-next-title { font-family:'Archivo Black',sans-serif; font-size:clamp(36px,5vw,72px); text-transform:uppercase; letter-spacing:-0.02em; line-height:0.95; }
          .lg-next-arrow { position:absolute; right:64px; top:50%; transform:translateY(-50%); font-family:'Archivo Black',sans-serif; font-size:80px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1); }
          .lg-next:hover .lg-next-arrow { transform:translateY(-50%) translateX(16px); }

          @media (max-width:900px) {
            .lg-hero { padding:100px 24px 48px; }
            .lg-section { padding:64px 24px 80px; }
            .lg-bento { grid-template-columns:repeat(2,1fr); grid-auto-rows:180px; }
            .lg-tile { grid-column:auto !important; grid-row:auto !important; }
            .lg-tile:nth-child(1), .lg-tile:nth-child(6) { grid-column:1 / span 2 !important; }
            .lg-next { padding:56px 24px; }
            .lg-next-arrow { display:none; }
          }

          .lg-back { border:1px solid rgba(255,255,255,0.85); border-radius:9999px; padding:10px 20px; color:#fff; transition:background 250ms ease,color 250ms ease,border-color 250ms ease,opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          .lg-back:hover { background:#d3fa53; border-color:#d3fa53; color:#0a0a0a; }
          .lg-back.lg-reveal:hover { transform:scale(1.08); }
          .lg-back:hover svg { transform:translateX(-3px) scale(1.3); }
          .lg-back svg { transition:transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          /* ===== BACK FIJO (acompaña el scroll) ===== */
          .lg-back { position:fixed; top:92px; left:32px; z-index:85; margin:0; }
          .lg-hero { padding-top:160px; }
          .lg-back.lg-back--light { color:#0a0a0a; border-color:rgba(10,10,10,0.7); }
          .lg-back.lg-back--light:hover { background:#0a0a0a; border-color:#0a0a0a; color:#fff; }
          @media (max-width:900px) {
            .lg-back { top:84px; left:16px; }
            .lg-hero { padding-top:150px; }
          }

          /* ===== BACK: efecto vidrio (igual que el menú) ===== */
          .lg-back {
            background:rgba(240,242,233,0.1);
            border-color:rgba(255,255,255,0.55);
            -webkit-backdrop-filter:blur(16px) saturate(1.6);
            backdrop-filter:blur(16px) saturate(1.6);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -12px rgba(0,0,0,0.35);
          }
          .lg-back.lg-back--light {
            background:rgba(0,0,0,0.07);
            border-color:rgba(10,10,10,0.35);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 30px -12px rgba(0,0,0,0.3);
          }
          .lg-back:hover { background:#d3fa53; border-color:#d3fa53; }
          .lg-back.lg-back--light:hover { background:#0a0a0a; border-color:#0a0a0a; }

          /* ===== Logofolio: banner + bento de logos ===== */
          .lg-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
          .lg-banner { border-radius:6px; overflow:hidden; }
          .lg-banner img { display:block; width:100%; height:auto; }
          .lg-hero { padding-bottom:0; }
          .lg-meta { margin-top:40px; }
          .lg-section { background:#0a0a0a; color:#f0f2e9; padding:40px 64px 120px; }
          .lg-bento { grid-auto-rows:clamp(170px,19vw,290px); }
          .lg-tile { padding:0; background:#efefe7; }
          .lg-tile img { width:100%; height:100%; max-width:none; max-height:none; object-fit:cover; transform:scale(1.12); transition:transform 900ms cubic-bezier(0.16,1,0.3,1); }
          .lg-tile:hover { transform:none; }
          .lg-tile:hover img { transform:scale(1.22); }
          .lg-tile-name { position:absolute; left:18px; bottom:14px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(10,10,10,0.45); opacity:0; transform:translateY(6px); transition:opacity 400ms ease, transform 400ms ease; }
          .lg-tile:hover .lg-tile-name { opacity:1; transform:none; }
          @media (max-width:900px) {
            .lg-section { padding:24px 24px 80px; }
            .lg-bento { grid-template-columns:repeat(2,1fr); grid-auto-rows:170px; }
            .lg-tile { grid-column:auto !important; grid-row:auto !important; }
            .lg-tile:nth-child(1), .lg-tile:nth-child(4) { grid-column:1 / span 2 !important; }
          }
          @media (prefers-reduced-motion: reduce) { .lg-tile img { transition:none; } .lg-tile:hover img { transform:scale(1.12); } }
        `}</style>

        <section className="lg-hero" data-nav-theme="dark" data-cursor-theme="dark">
          <Link href="/" className="lg-back lg-reveal" data-cursor="hover">
            <svg viewBox="0 0 14 14"><path d="M9 2L4 7L9 12" /></svg>
            Back
          </Link>
          <h1 className="lg-sr">Logofolio</h1>
          <div className="lg-banner lg-reveal lg-d1">
            <img src="/projects/logofolio/intro.jpg" alt="Logofolio Vol.1 — Manuel Reis, 2026" />
          </div>
          <div className="lg-meta lg-reveal lg-d3">
            {[
              { label: 'Year', value: '2026' },
              { label: 'Scope', value: 'Branding · Identity' },
              { label: 'Marks', value: '8 logos' },
            ].map((m) => (
              <div className="lg-meta-item" key={m.label}>
                <div className="lg-meta-label">{m.label}</div>
                <div className="lg-meta-value">{m.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg-section" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="lg-bento">
            {TILES.map((t, i) => (
              <div
                key={t.name}
                className="lg-tile lg-reveal"
                style={{ gridColumn: t.col, gridRow: t.row, transitionDelay: `${(i % 4) * 80}ms` }}
              >
                <img src={t.src} alt={`${t.name} logo`} />
                <span className="lg-tile-name">{t.name}</span>
              </div>
            ))}
          </div>
        </section>

        <Link href="/work/humanly" className="lg-next">
          <div className="lg-next-label">Next project</div>
          <div className="lg-next-title">Humanly</div>
          <div className="lg-next-arrow">→</div>
        </Link>
      </main>

      <Footer />
    </>
  );
}
