'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { NavFloating } from '@/components/sections/nav-floating';
import { Footer } from '@/components/sections/footer';

export default function EmeraldPage() {
  useEffect(() => {
    // Siempre empezar arriba del todo (el scroll de la home se heredaba)
    try { history.scrollRestoration = 'manual'; } catch {}
    const toTop = () => {
      try {
        const l = (window as unknown as { lenis?: { scrollTo: (n: number, o?: object) => void } }).lenis;
        l?.scrollTo(0, { immediate: true, force: true });
      } catch {}
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };
    toTop();
    // Durante ~1s forzamos arriba en cada frame, por si el scroll suave o
    // el router intentan restaurar la posición anterior.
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
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('em-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.em-reveal').forEach((el) => observer.observe(el));
    setTimeout(() => {
      document.querySelectorAll('.em-hero .em-reveal').forEach((el) => el.classList.add('em-visible'));
    }, 100);

    function animateCount(el: Element, target: number, prefix: string, suffix: string) {
      const duration = 1200;
      const startTime = performance.now();
      function update(now: number) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    }
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.em-count').forEach((el) => {
              const text = el.textContent?.trim() || '';
              const match = text.match(/^([+-]?)(\d+)(%?)$/);
              if (match) animateCount(el, parseInt(match[2]), match[1], match[3]);
            });
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('.em-stats').forEach((el) => statObserver.observe(el));

    // Botón Back fijo: cambia de color según el fondo que tiene debajo
    const backEl = document.querySelector('.em-back');
    const setBackTheme = () => {
      let theme = 'dark';
      document.querySelectorAll('[data-nav-theme]').forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom > 110) theme = sec.getAttribute('data-nav-theme') || 'dark';
      });
      backEl?.classList.toggle('em-back--light', theme !== 'dark');
    };
    setBackTheme();
    window.addEventListener('scroll', setBackTheme, { passive: true });
    window.addEventListener('resize', setBackTheme);

    return () => {
      cancelAnimationFrame(t1); clearTimeout(t2); clearTimeout(t3);
      observer.disconnect(); statObserver.disconnect();
      window.removeEventListener('scroll', setBackTheme);
      window.removeEventListener('resize', setBackTheme);
    };
  }, []);

  const PlaceholderIcon = () => (
    <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'currentColor', fill: 'none', strokeWidth: 1.2, opacity: 0.4 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
    </svg>
  );

  const Placeholder = ({ ratio, label, dark, src }: { ratio: string; label: string; dark?: boolean; src?: string }) => src ? (
    <div className="em-img" style={{ aspectRatio: ratio, borderRadius: 4, overflow: 'hidden' }}>
      <img src={src} alt={label.replace(/\.\w+$/, '')} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  ) : (
    <div
      style={{
        aspectRatio: ratio, padding: 24,
        background: dark ? 'rgba(233,217,202,0.04)' : 'rgba(26,36,56,0.04)',
        border: `1px solid ${dark ? 'rgba(233,217,202,0.08)' : 'rgba(26,36,56,0.08)'}`,
        borderRadius: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12,
        color: dark ? 'rgba(233,217,202,0.2)' : 'rgba(26,36,56,0.2)',
        fontFamily: 'var(--font-geist-mono,monospace)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.14em', textAlign: 'center',
      }}
    >
      <PlaceholderIcon />{label}
    </div>
  );

  return (
    <>
      <NavFloating />
      <main>
        <style>{`
          .em-reveal { opacity:0; transform:translateY(28px); transition:opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 700ms cubic-bezier(0.16,1,0.3,1); }
          .em-reveal.em-visible { opacity:1; transform:translateY(0); }
          .em-d1{transition-delay:100ms} .em-d2{transition-delay:200ms} .em-d3{transition-delay:300ms} .em-d4{transition-delay:400ms}

          .em-hero { min-height:100vh; background:#1a2438; color:#e9d9ca; padding:120px 64px 64px; display:flex; flex-direction:column; }
          .em-back { display:inline-flex; align-items:center; gap:8px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; text-decoration:none; color:rgba(233,217,202,0.45); margin-bottom:48px; transition:color 250ms ease; align-self:flex-start; }
          .em-back:hover { color:#7fa2ff; }
          .em-back svg { width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2; transition:transform 250ms ease; }
          .em-back:hover svg { transform:translateX(-3px); }
          .em-eyebrow { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(233,217,202,0.4); display:flex; align-items:center; gap:10px; margin-bottom:48px; }
          .em-eyebrow::before { content:''; width:6px; height:6px; background:#7fa2ff; border-radius:50%; display:inline-block; }
          .em-hero-content { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:end; margin-bottom:64px; }
          .em-title-main { font-family:'Archivo Black',sans-serif; font-size:clamp(44px,5.6vw,92px); line-height:0.95; letter-spacing:-0.02em; text-transform:uppercase; }
          .em-title-main em { font-style:normal; color:#7fa2ff; display:block; }
          .em-subtitle { font-size:clamp(15px,1.4vw,18px); line-height:1.6; color:rgba(233,217,202,0.55); max-width:420px; align-self:end; }
          .em-cover { width:100%; border-radius:4px; overflow:hidden; margin-bottom:64px; }
          .em-meta-bar { display:flex; border-top:1px solid rgba(233,217,202,0.1); flex-wrap:wrap; }
          .em-meta-item { flex:1; min-width:160px; padding:24px 0; border-right:1px solid rgba(233,217,202,0.1); }
          .em-meta-item:last-child { border-right:none; }
          .em-meta-label { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(233,217,202,0.35); margin-bottom:8px; }
          .em-meta-value { font-size:14px; font-weight:500; color:#e9d9ca; }

          .em-exec { display:grid; grid-template-columns:1fr 1fr 1fr; background:#1a2438; border-bottom:1px solid rgba(233,217,202,0.08); }
          .em-exec-col { padding:56px 48px; border-right:1px solid rgba(233,217,202,0.08); }
          .em-exec-col:last-child { border-right:none; }
          .em-exec-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.16em; display:flex; align-items:center; gap:8px; margin-bottom:20px; color:rgba(233,217,202,0.4); }
          .em-exec-dot { width:6px; height:6px; border-radius:50%; display:inline-block; }
          .em-exec-text { font-size:15px; line-height:1.6; color:rgba(233,217,202,0.7); margin-bottom:24px; }
          .em-exec-kpis { display:flex; gap:20px; flex-wrap:wrap; }
          .em-exec-kpi { display:flex; flex-direction:column; gap:2px; }
          .em-kpi-num { font-family:'Archivo Black',sans-serif; font-size:28px; color:#7fa2ff; letter-spacing:-0.02em; }
          .em-kpi-label { font-family:var(--font-geist-mono,monospace); font-size:9px; text-transform:uppercase; letter-spacing:0.08em; color:rgba(233,217,202,0.4); max-width:90px; line-height:1.3; }

          .em-section { padding:120px 64px; }
          .em-section--cream { background:#e9d9ca; color:#1a2438; }
          .em-section--dark  { background:#1a2438; color:#e9d9ca; }
          .em-section--lime  { background:#2b4cff; color:#e9d9ca; }
          .em-section--white { background:#fff; color:#1a2438; }
          .em-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:#2b4cff; margin-bottom:20px; }
          .em-section--dark .em-label { color:#7fa2ff; }
          .em-sec-title { font-family:'Archivo Black',sans-serif; font-size:clamp(32px,4vw,60px); line-height:1.0; letter-spacing:-0.02em; text-transform:uppercase; margin-bottom:48px; }
          .em-body { font-size:clamp(15px,1.3vw,17px); line-height:1.65; color:rgba(26,36,56,0.5); max-width:640px; }
          .em-section--dark .em-body { color:rgba(233,217,202,0.55); }
          .em-img-wrap { margin-top:48px; }
          .em-img-wrap--narrow { max-width:720px; }

          .em-cols { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:48px; }
          .em-card { padding:36px; border-radius:8px; border:1px solid rgba(26,36,56,0.1); background:rgba(255,255,255,0.5); }
          .em-card-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; margin-bottom:16px; color:#2b4cff; }
          .em-card--problem .em-card-tag { color:#c0392b; }
          .em-card-text { font-size:15px; line-height:1.55; color:rgba(26,36,56,0.7); }
          .em-list { list-style:none; display:flex; flex-direction:column; gap:10px; margin-top:4px; }
          .em-list li { font-size:14px; line-height:1.45; color:rgba(26,36,56,0.6); padding-left:16px; position:relative; }
          .em-list li::before { content:'—'; position:absolute; left:0; color:#2b4cff; font-family:var(--font-geist-mono,monospace); font-size:11px; }

          .em-pills { display:flex; flex-wrap:wrap; gap:10px; margin-top:32px; }
          .em-pill { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; padding:10px 18px; border-radius:9999px; border:1px solid rgba(26,36,56,0.1); transition:background 200ms ease; cursor:default; }
          .em-pill:hover { background:#7fa2ff; border-color:#7fa2ff; }

          .em-stats { display:grid; grid-template-columns:repeat(3,1fr); border:1px solid rgba(26,36,56,0.1); border-radius:8px; overflow:hidden; margin-top:48px; }
          .em-section--dark .em-stats { border-color:rgba(233,217,202,0.1); }
          .em-stat { padding:40px 36px; border-right:1px solid rgba(26,36,56,0.1); }
          .em-section--dark .em-stat { border-color:rgba(233,217,202,0.1); }
          .em-stat:last-child { border-right:none; }
          .em-stat-num { font-family:'Archivo Black',sans-serif; font-size:clamp(40px,5vw,72px); line-height:1; letter-spacing:-0.03em; margin-bottom:12px; }
          .em-section--dark .em-stat-num { color:#7fa2ff; }
          .em-stat-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; opacity:0.5; line-height:1.4; }

          .em-pillars { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:48px; }
          .em-pillar { padding:40px 32px; border:1px solid rgba(233,217,202,0.1); border-radius:8px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1),border-color 300ms ease; }
          .em-pillar:hover { transform:translateY(-6px); border-color:#7fa2ff; }
          .em-pillar-num { font-family:'Archivo Black',sans-serif; font-size:40px; color:rgba(233,217,202,0.12); margin-bottom:16px; }
          .em-pillar-title { font-family:'Archivo Black',sans-serif; font-size:22px; text-transform:uppercase; color:#7fa2ff; margin-bottom:12px; }
          .em-pillar-text { font-size:14px; line-height:1.55; color:rgba(233,217,202,0.55); }

          .em-swatches { display:grid; grid-template-columns:2fr 1fr 1fr; gap:16px; margin-top:48px; }
          .em-swatch { border-radius:8px; padding:24px; min-height:160px; display:flex; flex-direction:column; justify-content:flex-end; font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; }
          .em-swatch strong { font-family:'Archivo Black',sans-serif; font-size:20px; letter-spacing:-0.01em; margin-bottom:4px; font-weight:400; }

          .em-grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:48px; }

          .em-quote { font-family:'Archivo Black',sans-serif; font-size:clamp(28px,4vw,56px); line-height:1.05; letter-spacing:-0.02em; text-transform:uppercase; max-width:900px; margin-bottom:32px; }
          .em-quote em { font-style:normal; background:#1a2438; color:#7fa2ff; padding:0 10px; }

          .em-next { display:block; padding:80px 64px; background:#2b4cff; text-decoration:none; color:#e9d9ca; position:relative; overflow:hidden; transition:background 300ms ease; }
          .em-next:hover { background:#1f3be0; }
          .em-next-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:16px; }
          .em-next-title { font-family:'Archivo Black',sans-serif; font-size:clamp(36px,5vw,72px); text-transform:uppercase; letter-spacing:-0.02em; line-height:0.95; }
          .em-next-arrow { position:absolute; right:64px; top:50%; transform:translateY(-50%); font-family:'Archivo Black',sans-serif; font-size:80px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1); }
          .em-next:hover .em-next-arrow { transform:translateY(-50%) translateX(16px); }


          .em-title-main { margin-bottom:56px; }
          .em-ft-head { display:grid; grid-template-columns:1fr 80px 1fr; font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; margin-bottom:8px; color:rgba(233,217,202,0.4); }
          .em-ft-head span:last-child { color:#7fa2ff; grid-column:3; }
          .em-fromto .em-stats { display:block; border:none; border-radius:0; margin-top:0; }
          .em-ft-row { display:grid; grid-template-columns:1fr 80px 1fr; align-items:center; padding:40px 0; border-top:1px solid rgba(233,217,202,0.1); }
          .em-ft-num { font-family:'Archivo Black',sans-serif; font-size:clamp(48px,8vw,128px); line-height:0.95; letter-spacing:-0.04em; }
          .em-ft-from .em-ft-num { color:rgba(233,217,202,0.18); }
          .em-ft-to .em-ft-num { color:#7fa2ff; }
          .em-ft-label { font-size:14px; margin-top:10px; color:rgba(233,217,202,0.5); max-width:260px; }
          .em-ft-to .em-ft-label { color:rgba(233,217,202,0.85); }
          .em-ft-arrow { font-family:'Archivo Black',sans-serif; font-size:40px; color:rgba(233,217,202,0.3); text-align:center; }
          .em-pillars--light .em-pillar { border-color:rgba(26,36,56,0.12); padding:48px 32px; }
          .em-pillars--light .em-pillar:hover { border-color:#0b8f5a; }
          .em-pillars--light .em-pillar-num { color:rgba(26,36,56,0.12); }
          .em-pillars--light .em-pillar-title { color:#1a2438; font-size:clamp(28px,3.4vw,48px); margin:0; }
          .em-type { display:flex; align-items:center; gap:32px; margin-top:48px; }
          .em-type-aa { font-family:'Archivo Black',sans-serif; font-size:clamp(80px,12vw,180px); line-height:0.9; letter-spacing:-0.04em; color:#0b8f5a; }
          .em-type-name { font-family:'Archivo Black',sans-serif; font-size:32px; text-transform:uppercase; }
          .em-type-meta { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; opacity:0.5; margin-top:6px; }
          .em-bento { display:grid; grid-template-columns:2fr 1fr; grid-template-rows:auto auto; gap:16px; margin-top:48px; }
          .em-bento-big { grid-row:span 2; }
          .em-bento-big > div { height:100%; min-height:320px; aspect-ratio:auto !important; }
          @media (max-width:900px) {
            .em-ft-head { display:none; }
            .em-ft-row { grid-template-columns:1fr; gap:8px; }
            .em-ft-arrow { display:none; }
            .em-bento { grid-template-columns:1fr; }
            .em-bento-big { grid-row:auto; }
          }
          @media (max-width:900px) {
            .em-hero { padding:100px 24px 48px; }
            .em-hero-content, .em-cols, .em-exec, .em-stats, .em-pillars, .em-swatches { grid-template-columns:1fr; gap:32px; }
            .em-grid3 { grid-template-columns:1fr 1fr; }
            .em-exec-col { border-right:none; border-bottom:1px solid rgba(233,217,202,0.08); padding:40px 24px; }
            .em-stat { border-right:none; border-bottom:1px solid rgba(26,36,56,0.1); }
            .em-section { padding:80px 24px; }
            .em-next { padding:56px 24px; }
            .em-next-arrow { display:none; }
          }

          /* ===== AJUSTES v3 ===== */
          .em-center { text-align:center; }
          .em-back { border:1px solid rgba(255,255,255,0.85); border-radius:9999px; padding:10px 20px; color:#fff; transition:background 250ms ease,color 250ms ease,border-color 250ms ease; }
          .em-back:hover { background:#2b4cff; border-color:#7fa2ff; color:#e9d9ca; }
          .em-title-main { text-align:center; font-size:clamp(44px,7vw,112px); }
          .em-title-main em { display:block; }
          .em-cover { margin-bottom:72px; }
          .em-meta-item { padding:28px 32px; }
          .em-meta-item:first-child { padding-left:0; }
          .em-meta-bar { margin-top:8px; }

          .em-fromto .em-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:0; border:none; margin-top:0; }
          .em-ft-col { display:flex; flex-direction:column; align-items:center; text-align:center; padding:24px 32px; border-right:1px solid rgba(233,217,202,0.1); }
          .em-ft-col:last-child { border-right:none; }
          .em-ft-col .em-ft-label { margin-left:auto; margin-right:auto; }
          .em-ft-num { font-size:clamp(56px,8vw,128px); }
          .em-ft-arrow { font-size:48px; line-height:1; margin:28px 0; color:#7fa2ff; }

          .em-pillars { gap:24px; }
          .em-pillar { text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:24px; }
          .em-pillar-icon { width:56px; height:56px; stroke:#0b8f5a; fill:none; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }
          .em-pillar-title { margin:0; }

          .em-section--xl { padding-top:160px; padding-bottom:160px; }
          .em-sec-title--xl { font-size:clamp(48px,8vw,128px); line-height:0.95; margin-bottom:72px; }
          .em-section--xl .em-label { font-size:13px; }
          .em-section--xl .em-swatch { min-height:240px; }
          .em-section--xl .em-type { justify-content:center; margin:72px 0; }
          .em-section--xl .em-type-aa { font-size:clamp(120px,18vw,260px); }
          .em-section--xl .em-type-name { font-size:clamp(32px,4vw,56px); }

          .em-section--lime { text-align:center; padding:140px 64px; }
          .em-quote { max-width:1100px; margin:0 auto; text-transform:none; display:flex; flex-direction:column; gap:12px; align-items:center; }
          .em-quote-light { font-family:var(--font-geist,'Geist',sans-serif); font-weight:300; font-size:clamp(22px,2.6vw,38px); letter-spacing:-0.01em; line-height:1.2; }
          .em-quote em { background:none; color:#1a2438; padding:0; font-family:'Archivo Black',sans-serif; font-size:clamp(36px,6vw,92px); text-transform:uppercase; line-height:0.98; letter-spacing:-0.03em; }

          .em-next--emerald { background:#0b8f5a; color:#fff; }
          .em-next--emerald:hover { background:#09784b; }

          @media (max-width:900px) {
            .em-meta-item { padding:20px 16px; }
            .em-fromto .em-stats { grid-template-columns:1fr; }
            .em-ft-col { border-right:none; border-bottom:1px solid rgba(233,217,202,0.1); padding:40px 0; }
            .em-ft-arrow { display:block; }
            .em-section--xl { padding-top:96px; padding-bottom:96px; }
            .em-section--lime { padding:96px 24px; }
          }

          /* ===== AJUSTES v4 ===== */
          .em-title-main { font-size:clamp(34px,5vw,78px); }
          .em-duo { display:grid; grid-template-columns:1fr 1fr; gap:16px; max-width:560px; margin:0 auto; }
          .em-sys-row { display:grid; grid-template-columns:1fr auto; gap:48px; align-items:center; }
          .em-section--xl .em-swatch { min-height:180px; }
          .em-section--xl .em-sys-row .em-swatches { grid-template-columns:repeat(5,1fr); }
          .em-section--xl .em-type { margin:0; justify-content:flex-start; gap:20px; }
          .em-section--xl .em-type-aa { font-size:clamp(64px,7vw,104px); }
          .em-section--xl .em-type-name { font-size:clamp(20px,2vw,28px); }
          .em-section--xl .em-type-meta { max-width:150px; line-height:1.4; }
          .em-next--cream { background:#e9d9ca; color:#1a2438; }
          .em-next--cream:hover { background:#dcc7b2; }
          @media (max-width:900px) {
            .em-sys-row { grid-template-columns:1fr; gap:32px; }
            .em-section--xl .em-sys-row .em-swatches { grid-template-columns:1fr; }
            .em-duo { max-width:none; }
          }

          /* ===== BACK: más "clicable" ===== */
          .em-back { transition:background 250ms ease,color 250ms ease,border-color 250ms ease,opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          .em-back.em-reveal:hover { transform:scale(1.08); }
          .em-back:hover svg { transform:translateX(-3px) scale(1.3); }
          .em-back svg { transition:transform 350ms cubic-bezier(0.34,1.56,0.64,1); }

          /* ===== BACK FIJO (acompaña el scroll) ===== */
          .em-back { position:fixed; top:92px; left:32px; z-index:85; margin:0; }
          .em-hero { padding-top:160px; }
          .em-back.em-back--light { color:#1a2438; border-color:rgba(26,36,56,0.7); }
          .em-back.em-back--light:hover { background:#1a2438; border-color:#1a2438; color:#fff; }
          @media (max-width:900px) {
            .em-back { top:84px; left:16px; }
            .em-hero { padding-top:150px; }
          }

          /* ===== BACK: efecto vidrio (igual que el menú) ===== */
          .em-back {
            background:rgba(233,217,202,0.1);
            border-color:rgba(255,255,255,0.55);
            -webkit-backdrop-filter:blur(16px) saturate(1.6);
            backdrop-filter:blur(16px) saturate(1.6);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -12px rgba(0,0,0,0.35);
          }
          .em-back.em-back--light {
            background:rgba(0,0,0,0.07);
            border-color:rgba(26,36,56,0.35);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 30px -12px rgba(0,0,0,0.3);
          }
          .em-back:hover { background:#7fa2ff; border-color:#7fa2ff; }
          .em-back.em-back--light:hover { background:#1a2438; border-color:#1a2438; }
        
          .em-pillar-desc { font-size:14px; line-height:1.55; opacity:0.7; margin-top:10px; max-width:220px; margin-left:auto; margin-right:auto; }
          .em-lead { max-width:620px; margin:28px auto 0; text-align:center; font-size:clamp(15px,1.4vw,18px); line-height:1.6; opacity:0.65; }
          .em-section--xl .em-swatch { font-size:10px; }
          .em-section--xl .em-swatch strong { font-size:16px; }
        
          .em-cmp { display:grid; grid-template-columns:1fr 1fr; gap:24px; max-width:1100px; margin:56px auto 0; }
          .em-cmp-item { margin:0; }
          .em-cmp-frame { border-radius:8px; overflow:hidden; background:#e9d9ca; }
          .em-cmp-frame img { display:block; width:100%; height:auto; transition:transform 900ms cubic-bezier(0.16,1,0.3,1); }
          .em-cmp-item:hover .em-cmp-frame img { transform:scale(1.03); }
          .em-cmp-title { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:#2b4cff; margin:20px 0 10px; }
          .em-cmp-item p { font-size:15px; line-height:1.6; opacity:0.7; max-width:460px; margin:0; }
          @media (max-width:900px) { .em-cmp { grid-template-columns:1fr; } }
          @media (prefers-reduced-motion: reduce) { .em-cmp-frame img { transition:none; } }
        `}</style>

        {/* HERO */}
        <section className="em-hero" data-nav-theme="dark" data-cursor-theme="dark">
          <Link href="/" className="em-back em-reveal" data-cursor="hover">
            <svg viewBox="0 0 14 14"><path d="M9 2L4 7L9 12" /></svg>
            Back
          </Link>
          <h1 className="em-title-main em-reveal em-d2">
            A brand that earns trust,<br /><em>before a word is spoken.</em>
          </h1>
          <div className="em-cover em-reveal em-d3">
            <Placeholder dark ratio="16/6" label="Hero brand mockup" src="/projects/emerald/hero.jpg" />
          </div>
          <div className="em-meta-bar">
            {[
              { label: 'Client', value: 'Emerald Clinical' },
              { label: 'Year', value: '2025' },
              { label: 'Role', value: 'Senior Designer' },
              { label: 'Scope', value: 'Branding' },
            ].map((item, i) => (
              <div className="em-meta-item em-reveal" key={item.label} style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="em-meta-label">{item.label}</div>
                <div className="em-meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FROM -> TO */}
        <section className="em-section em-section--dark em-fromto" data-nav-theme="dark" data-cursor-theme="dark" style={{ paddingTop: 40 }}>
          <div className="em-stats">
            {[
              { from: '42%', fromL: 'Couldn’t recall the brand after 24h', to: '+38%', toL: 'Brand recall · measured 24h after exposure' },
              { from: '65%', fromL: 'Visual inconsistency across assets', to: '+73%', toL: 'Brand consistency across digital and print' },
              { from: '54%', fromL: 'Described the brand as “cold” or “too corporate”', to: '+41%', toL: 'Positive perception shift towards “trustworthy” and “human”' },
            ].map((r, i) => (
              <div className="em-ft-col em-reveal" key={r.to} style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="em-ft-from">
                  <div className="em-ft-num">{r.from}</div>
                  <div className="em-ft-label">{r.fromL}</div>
                </div>
                <div className="em-ft-arrow">↓</div>
                <div className="em-ft-to">
                  <div className="em-ft-num em-count">{r.to}</div>
                  <div className="em-ft-label">{r.toL}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STRATEGY */}
        <section className="em-section em-section--cream" data-nav-theme="light">
          <div className="em-label em-center em-reveal">Strategy</div>
          <h2 className="em-sec-title em-center em-reveal em-d1">Three pillars<br />drove every decision.</h2>
          <div className="em-pillars em-pillars--light">
            {[
              { t: 'Trust', d: 'Clear hierarchy and professional tone.', icon: (<><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" /><path d="M8.5 12l2.5 2.5L15.5 9.5" /></>) },
              { t: 'Clarity', d: 'Simplified visuals and strong contrast.', icon: (<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>) },
              { t: 'Human Approach', d: 'Warmth, empathy and real people.', icon: (<><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></>) },
            ].map((p, i) => (
              <div className="em-pillar em-reveal" key={p.t} style={{ transitionDelay: `${i * 100}ms` }}>
                <svg className="em-pillar-icon" viewBox="0 0 24 24">{p.icon}</svg>
                <div className="em-pillar-title">{p.t}</div>
                <p className="em-pillar-desc">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PREVIOUS LOGO + EARLY TESTING */}
        <section className="em-section em-section--white" data-nav-theme="light">
          <div className="em-label em-center em-reveal">Concept development</div>
          <h2 className="em-sec-title em-center em-reveal em-d1">Where it started.</h2>
          <div className="em-cmp">
            <figure className="em-cmp-item em-reveal">
              <div className="em-cmp-frame">
                <img src="/projects/emerald/08%20Concept_1.png" alt="Previous Emerald Clinical logo" />
              </div>
              <figcaption>
                <div className="em-cmp-title">Previous logo</div>
                <p>The previous logo lacked recognisability and felt cold and outdated, which raised concerns for the client.</p>
              </figcaption>
            </figure>
            <figure className="em-cmp-item em-reveal em-d1">
              <div className="em-cmp-frame">
                <img src="/projects/emerald/08%20Concept_2.png" alt="Early logo and name testing" />
              </div>
              <figcaption>
                <div className="em-cmp-title">Early logo and name testing</div>
                <p>During early exploration, the brand tested different names, visual languages and colour directions. Instead of committing to a final look too early, the logo development focused on structure and meaning.</p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* THE MARK */}
        <section className="em-section em-section--dark em-section--xl" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="em-label em-center em-reveal">The mark</div>
          <h2 className="em-sec-title em-sec-title--xl em-center em-reveal em-d1">An <span style={{ color: '#7fa2ff' }}>E</span> that is<br />also a cross.</h2>
          <p className="em-lead em-reveal em-d2">
            The final mark uses a modular grid that subtly forms both an “E” and a cross, referencing Emerald while signalling healthcare, care and clinical trust.
          </p>
          <div className="em-duo em-reveal em-d2">
            <Placeholder dark ratio="1/1" label="Logo modular grid" src="/projects/emerald/mark-1.jpg" />
            <Placeholder dark ratio="1/1" label="Logo E and cross" src="/projects/emerald/mark-2.jpg" />
          </div>
        </section>

        {/* SYSTEM */}
        <section className="em-section em-section--white em-section--xl" data-nav-theme="light">
          <div className="em-label em-center em-reveal">Brand identity</div>
          <h2 className="em-sec-title em-sec-title--xl em-center em-reveal em-d1">The system</h2>
          <div className="em-sys-row em-reveal em-d1">
            <div className="em-swatches" style={{ marginTop: 0 }}>
              <div className="em-swatch" style={{ background: '#34D399', color: '#1a2438' }}><strong>Emerald 400</strong>#34D399</div>
              <div className="em-swatch" style={{ background: '#859669', color: '#1a2438' }}><strong>Emerald 600</strong>#859669</div>
              <div className="em-swatch" style={{ background: '#065F46', color: '#fff' }}><strong>Emerald 800</strong>#065F46</div>
              <div className="em-swatch" style={{ background: '#E5E5E5', color: '#1a2438' }}><strong>Cloud</strong>#E5E5E5</div>
              <div className="em-swatch" style={{ background: '#050505', color: '#fff' }}><strong>Midnight</strong>#050505</div>
            </div>
            <div className="em-type">
              <div className="em-type-aa">Aa</div>
              <div>
                <div className="em-type-name">Sinter</div>
                <div className="em-type-meta">Geometric, clean, humanist · Light 300 to Bold 700</div>
              </div>
            </div>
          </div>
          <div className="em-bento em-reveal em-d3">
            <div className="em-bento-big"><Placeholder ratio="auto" label="Collateral and signage" src="/projects/emerald/collateral.jpg" /></div>
            <Placeholder ratio="4/3" label="Digital and mobile" src="/projects/emerald/digital.jpg" />
            <Placeholder ratio="4/3" label="Business cards" src="/projects/emerald/cards.jpg" />
          </div>
        </section>

        {/* TAKEAWAY */}
        <section className="em-section em-section--lime" data-nav-theme="lime">
          <div className="em-quote em-reveal">
            <span className="em-quote-light">Good branding makes people feel</span>
            <em>safe, confident and understood.</em>
          </div>
        </section>

        <Link href="/work/beam" className="em-next em-next--cream">
          <div className="em-next-label">Next project</div>
          <div className="em-next-title">Beam</div>
          <div className="em-next-arrow">→</div>
        </Link>
      </main>

      <Footer />
    </>
  );
}
