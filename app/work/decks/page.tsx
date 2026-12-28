'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { NavFloating } from '@/components/sections/nav-floating';
import { Footer } from '@/components/sections/footer';

/**
 * DECKS · placeholder
 * Para cambiar un placeholder por una slide real, agrega  src: '/projects/decks/archivo.jpg'
 * en la slide correspondiente. Sin "src" se ve el placeholder.
 */
type Slide = { label: string; src?: string };
type Deck = { client: string; purpose: string; year: string; tone: 'light' | 'dark'; cover: Slide; slides: Slide[] };

const DECKS: Deck[] = [
  {
    client: 'Maggi',
    purpose: 'Corporate presentation',
    year: '2026',
    tone: 'light',
    cover: { label: 'Cover', src: '/projects/decks/maggi-01.png' },
    slides: [
      { label: 'Slide 02', src: '/projects/decks/maggi-02.png' },
      { label: 'Slide 03', src: '/projects/decks/maggi-03.png' },
      { label: 'Slide 04', src: '/projects/decks/maggi-04.png' },
      { label: 'Slide 05', src: '/projects/decks/maggi-05.png' },
      { label: 'Slide 06', src: '/projects/decks/maggi-06.png' },
      { label: 'Slide 07', src: '/projects/decks/maggi-07.png' },
      { label: 'Slide 08', src: '/projects/decks/maggi-08.png' },
      { label: 'Slide 09', src: '/projects/decks/maggi-09.png' },
    ],
  },
  {
    client: 'Nespresso',
    purpose: '',
    year: '2026',
    tone: 'dark',
    cover: { label: 'Cover', src: '/projects/decks/nespresso/Slide1.PNG' },
    slides: [
      { label: 'Slide 02', src: '/projects/decks/nespresso/Slide2.PNG' },
      { label: 'Slide 03', src: '/projects/decks/nespresso/Slide3.PNG' },
      { label: 'Slide 04', src: '/projects/decks/nespresso/Slide4.PNG' },
      { label: 'Slide 05', src: '/projects/decks/nespresso/Slide5.PNG' },
      { label: 'Slide 06', src: '/projects/decks/nespresso/Slide6.PNG' },
      { label: 'Slide 07', src: '/projects/decks/nespresso/Slide7.PNG' },
      { label: 'Slide 08', src: '/projects/decks/nespresso/Slide8.PNG' },
      { label: 'Slide 09', src: '/projects/decks/nespresso/Slide9.PNG' },
    ],
  },
  {
    client: 'Nestlé',
    purpose: '',
    year: '2026',
    tone: 'light',
    cover: { label: 'Cover', src: '/projects/decks/nestle/Slide1.PNG' },
    slides: [
      { label: 'Slide 02', src: '/projects/decks/nestle/Slide2.PNG' },
      { label: 'Slide 03', src: '/projects/decks/nestle/Slide3.PNG' },
      { label: 'Slide 04', src: '/projects/decks/nestle/Slide4.PNG' },
      { label: 'Slide 05', src: '/projects/decks/nestle/Slide5.PNG' },
      { label: 'Slide 06', src: '/projects/decks/nestle/Slide6.PNG' },
      { label: 'Slide 07', src: '/projects/decks/nestle/Slide7.PNG' },
      { label: 'Slide 08', src: '/projects/decks/nestle/Slide8.PNG' },
      { label: 'Slide 09', src: '/projects/decks/nestle/Slide9.PNG' },
    ],
  },
];

function SlideBox({ s, big }: { s: Slide; big?: boolean }) {
  return (
    <div className={`dk-slide dk-reveal${big ? ' dk-slide--big' : ''}`} data-cursor="hover">
      {s.src ? (
        <img src={s.src} alt={s.label} />
      ) : (
        <div className="dk-ph">
          <span className="dk-ph-icon">▭</span>
          <span className="dk-ph-label">{s.label}</span>
          <span className="dk-ph-ratio">16:9</span>
        </div>
      )}
    </div>
  );
}

export default function DecksPage() {
  useEffect(() => {
    try { history.scrollRestoration = 'manual'; } catch {}
    const toTop = () => {
      try {
        const l = (window as unknown as { lenis?: { scrollTo: (n: number, o?: object) => void } }).lenis;
        l?.scrollTo(0, { immediate: true, force: true });
      } catch {}
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };
    toTop();
    let t1 = 0;
    const until = performance.now() + 1000;
    const loop = () => {
      if (window.scrollY > 0) toTop();
      if (performance.now() < until) t1 = requestAnimationFrame(loop);
    };
    t1 = requestAnimationFrame(loop);
    const t2 = window.setTimeout(toTop, 100);
    const t3 = window.setTimeout(toTop, 400);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('dk-visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.dk-reveal').forEach((el) => observer.observe(el));
    setTimeout(() => {
      document.querySelectorAll('.dk-hero .dk-reveal').forEach((el) => el.classList.add('dk-visible'));
    }, 100);

    const backEl = document.querySelector('.dk-back');
    const setBackTheme = () => {
      let theme = 'dark';
      document.querySelectorAll('[data-nav-theme]').forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom > 110) theme = sec.getAttribute('data-nav-theme') || 'dark';
      });
      backEl?.classList.toggle('dk-back--light', theme !== 'dark');
    };
    setBackTheme();
    window.addEventListener('scroll', setBackTheme, { passive: true });
    window.addEventListener('resize', setBackTheme);

    return () => {
      cancelAnimationFrame(t1); clearTimeout(t2); clearTimeout(t3);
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
          .dk-reveal { opacity:0; transform:translateY(28px); transition:opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 700ms cubic-bezier(0.16,1,0.3,1); }
          .dk-reveal.dk-visible { opacity:1; transform:translateY(0); }
          .dk-d1{transition-delay:100ms} .dk-d2{transition-delay:200ms} .dk-d3{transition-delay:300ms}

          .dk-hero { background:#1a2438; color:#e9d9ca; padding:180px 64px 96px; text-align:center; }
          .dk-eyebrow { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(233,217,202,0.45); display:inline-flex; align-items:center; gap:10px; margin-bottom:32px; }
          .dk-eyebrow::before { content:''; width:6px; height:6px; background:#7fa2ff; border-radius:50%; }
          .dk-title { font-family:'Archivo Black',sans-serif; font-size:clamp(56px,9vw,150px); line-height:0.9; letter-spacing:-0.03em; text-transform:uppercase; }
          .dk-title em { font-style:normal; color:#7fa2ff; }
          .dk-sub { font-size:clamp(15px,1.4vw,18px); line-height:1.6; color:rgba(233,217,202,0.6); max-width:520px; margin:28px auto 0; }
          .dk-meta { display:flex; justify-content:center; gap:56px; margin-top:56px; flex-wrap:wrap; }
          .dk-meta-label { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(233,217,202,0.35); margin-bottom:8px; }
          .dk-meta-value { font-size:14px; font-weight:500; }

          .dk-deck { padding:120px 64px; }
          .dk-deck--light { background:#e9d9ca; color:#1a2438; }
          .dk-deck--dark { background:#1f2c4a; color:#e9d9ca; }
          .dk-deck-head { max-width:1100px; margin:0 auto 32px; }
          .dk-deck-num { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:12px; }
          .dk-deck-client { font-family:'Archivo Black',sans-serif; font-size:clamp(32px,4.4vw,68px); line-height:0.95; letter-spacing:-0.02em; text-transform:uppercase; }
          .dk-deck-purpose { font-size:15px; opacity:0.65; text-align:right; max-width:260px; line-height:1.5; }
          .dk-deck--light .dk-deck-num { color:#2b4cff; opacity:1; }
          .dk-deck--dark .dk-deck-num { color:#7fa2ff; opacity:1; }

          .dk-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; max-width:1100px; margin:0 auto; }
          .dk-slide { position:relative; aspect-ratio:16/9; border-radius:6px; overflow:hidden; transition:filter 400ms ease, opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1); }
          .dk-slide--big { grid-column:1 / span 2; }
          .dk-slide img { display:block; width:100%; height:100%; object-fit:cover; }
          /* Hover: la slide activa mantiene el color, el resto pasa a blanco y negro */
          .dk-grid:hover .dk-slide:not(:hover) { filter:grayscale(1); }

          .dk-ph { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; }
          .dk-deck--light .dk-ph { background:#dcc7b2; color:rgba(26,36,56,0.45); border:1px dashed rgba(26,36,56,0.25); border-radius:6px; }
          .dk-deck--dark .dk-ph { background:rgba(233,217,202,0.06); color:rgba(233,217,202,0.45); border:1px dashed rgba(233,217,202,0.25); border-radius:6px; }
          .dk-ph-icon { font-size:40px; line-height:1; }
          .dk-ph-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; }
          .dk-ph-ratio { font-family:var(--font-geist-mono,monospace); font-size:10px; letter-spacing:0.14em; opacity:0.6; }

          .dk-next { display:block; padding:80px 64px; background:#2b4cff; text-decoration:none; color:#e9d9ca; position:relative; overflow:hidden; transition:background 300ms ease; }
          .dk-next:hover { background:#1f3be0; }
          .dk-next-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:16px; }
          .dk-next-title { font-family:'Archivo Black',sans-serif; font-size:clamp(36px,5vw,72px); text-transform:uppercase; letter-spacing:-0.02em; line-height:0.95; }
          .dk-next-arrow { position:absolute; right:64px; top:50%; transform:translateY(-50%); font-family:'Archivo Black',sans-serif; font-size:80px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1); }
          .dk-next:hover .dk-next-arrow { transform:translateY(-50%) translateX(16px); }

          /* Back fijo con efecto glass */
          .dk-back { position:fixed; top:92px; left:32px; z-index:85; display:inline-flex; align-items:center; gap:8px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; text-decoration:none; color:#fff; border:1px solid rgba(255,255,255,0.45); border-radius:9999px; padding:10px 20px; background:rgba(255,255,255,0.12); backdrop-filter:blur(16px) saturate(1.4); -webkit-backdrop-filter:blur(16px) saturate(1.4); transition:background 250ms ease,color 250ms ease,border-color 250ms ease,opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          .dk-back svg { width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2; transition:transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          .dk-back:hover { background:#7fa2ff; border-color:#7fa2ff; color:#1a2438; }
          .dk-back.dk-reveal:hover { transform:scale(1.08); }
          .dk-back:hover svg { transform:translateX(-3px) scale(1.3); }
          .dk-back.dk-back--light { color:#1a2438; border-color:rgba(26,36,56,0.45); background:rgba(26,36,56,0.06); }
          .dk-back.dk-back--light:hover { background:#1a2438; border-color:#1a2438; color:#e9d9ca; }

          @media (max-width:900px) {
            .dk-hero { padding:150px 24px 64px; }
            .dk-deck { padding:72px 24px; }
            .dk-grid { grid-template-columns:1fr; }
            .dk-slide--big { grid-column:auto; }
            .dk-next { padding:56px 24px; }
            .dk-next-arrow { display:none; }
            .dk-back { top:84px; left:16px; }
          }
          @media (prefers-reduced-motion: reduce) { .dk-slide { transition:none; } }
        `}</style>

        <section className="dk-hero" data-nav-theme="dark" data-cursor-theme="dark">
          <Link href="/" className="dk-back dk-reveal" data-cursor="hover">
            <svg viewBox="0 0 14 14"><path d="M9 2L4 7L9 12" /></svg>
            Back
          </Link>
          <div className="dk-eyebrow dk-reveal">2026 · Presentation Design</div>
          <h1 className="dk-title dk-reveal dk-d1">Ideas that <em>present</em><br />themselves.</h1>
          <p className="dk-sub dk-reveal dk-d2">
            Pitch, corporate and training decks designed for companies that need to be clear, fast.
          </p>
          <div className="dk-meta dk-reveal dk-d3">
            <div><div className="dk-meta-label">Role</div><div className="dk-meta-value">Presentation Designer</div></div>
            <div><div className="dk-meta-label">Format</div><div className="dk-meta-value">PowerPoint</div></div>
            <div><div className="dk-meta-label">Scope</div><div className="dk-meta-value">Story · Layout · Visuals</div></div>
          </div>
        </section>

        {DECKS.map((d, i) => (
          <section
            key={i}
            className={`dk-deck dk-deck--${d.tone}`}
            data-nav-theme={d.tone === 'light' ? 'light' : 'dark'}
            data-cursor-theme={d.tone === 'light' ? 'light' : 'dark'}
          >
            <div className="dk-deck-head dk-reveal">
              <div className="dk-deck-client">{d.client}</div>
            </div>
            <div className="dk-grid">
              <SlideBox s={d.cover} big />
              {d.slides.map((s) => (
                <SlideBox key={s.label} s={s} />
              ))}
            </div>
          </section>
        ))}

        <Link href="/work/humanly" className="dk-next">
          <div className="dk-next-label">Next project</div>
          <div className="dk-next-title">Humanly</div>
          <div className="dk-next-arrow">→</div>
        </Link>
      </main>

      <Footer />
    </>
  );
}
