'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { NavFloating } from '@/components/sections/nav-floating';
import { Footer } from '@/components/sections/footer';

export default function BeamPage() {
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
            entry.target.classList.add('bm-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.bm-reveal').forEach((el) => observer.observe(el));
    setTimeout(() => {
      document.querySelectorAll('.bm-hero .bm-reveal').forEach((el) => el.classList.add('bm-visible'));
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
            entry.target.querySelectorAll('.bm-count').forEach((el) => {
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
    document.querySelectorAll('.bm-stats').forEach((el) => statObserver.observe(el));

    // Botón Back fijo: cambia de color según el fondo que tiene debajo
    const backEl = document.querySelector('.bm-back');
    const setBackTheme = () => {
      let theme = 'dark';
      document.querySelectorAll('[data-nav-theme]').forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= 110 && r.bottom > 110) theme = sec.getAttribute('data-nav-theme') || 'dark';
      });
      backEl?.classList.toggle('bm-back--light', theme !== 'dark');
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

  return (
    <>
      <NavFloating />
      <main>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap');
          .bm-reveal { opacity:0; transform:translateY(28px); transition:opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 700ms cubic-bezier(0.16,1,0.3,1); }
          .bm-reveal.bm-visible { opacity:1; transform:translateY(0); }
          .bm-d1{transition-delay:100ms} .bm-d2{transition-delay:200ms} .bm-d3{transition-delay:300ms} .bm-d4{transition-delay:400ms}

          .bm-hero { min-height:100vh; background:#0a0a0a; color:#f0f2e9; padding:120px 64px 64px; display:flex; flex-direction:column; }
          .bm-back { display:inline-flex; align-items:center; gap:8px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; text-decoration:none; color:rgba(240,242,233,0.45); margin-bottom:48px; transition:color 250ms ease; align-self:flex-start; }
          .bm-back:hover { color:#d3fa53; }
          .bm-back svg { width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2; transition:transform 250ms ease; }
          .bm-back:hover svg { transform:translateX(-3px); }
          .bm-eyebrow { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.4); display:flex; align-items:center; gap:10px; margin-bottom:48px; }
          .bm-eyebrow::before { content:''; width:6px; height:6px; background:#d3fa53; border-radius:50%; display:inline-block; }
          .bm-hero-content { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:end; margin-bottom:64px; }
          .bm-title-main { font-family:'Archivo Black',sans-serif; font-size:clamp(44px,5.6vw,92px); line-height:0.95; letter-spacing:-0.02em; text-transform:uppercase; }
          .bm-title-main em { font-style:normal; color:#d3fa53; display:block; }
          .bm-subtitle { font-size:clamp(15px,1.4vw,18px); line-height:1.6; color:rgba(240,242,233,0.55); max-width:420px; align-self:end; }
          .bm-cover { width:100%; border-radius:4px; overflow:hidden; margin-bottom:64px; }
          .bm-meta-bar { display:flex; border-top:1px solid rgba(240,242,233,0.1); flex-wrap:wrap; }
          .bm-meta-item { flex:1; min-width:160px; padding:24px 0; border-right:1px solid rgba(240,242,233,0.1); }
          .bm-meta-item:last-child { border-right:none; }
          .bm-meta-label { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.35); margin-bottom:8px; }
          .bm-meta-value { font-size:14px; font-weight:500; color:#f0f2e9; }

          .bm-exec { display:grid; grid-template-columns:1fr 1fr 1fr; background:#0a0a0a; border-bottom:1px solid rgba(240,242,233,0.08); }
          .bm-exec-col { padding:56px 48px; border-right:1px solid rgba(240,242,233,0.08); }
          .bm-exec-col:last-child { border-right:none; }
          .bm-exec-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.16em; display:flex; align-items:center; gap:8px; margin-bottom:20px; color:rgba(240,242,233,0.4); }
          .bm-exec-dot { width:6px; height:6px; border-radius:50%; display:inline-block; }
          .bm-exec-text { font-size:15px; line-height:1.6; color:rgba(240,242,233,0.7); margin-bottom:24px; }
          .bm-exec-kpis { display:flex; gap:20px; flex-wrap:wrap; }
          .bm-exec-kpi { display:flex; flex-direction:column; gap:2px; }
          .bm-kpi-num { font-family:'Archivo Black',sans-serif; font-size:28px; color:#d3fa53; letter-spacing:-0.02em; }
          .bm-kpi-label { font-family:var(--font-geist-mono,monospace); font-size:9px; text-transform:uppercase; letter-spacing:0.08em; color:rgba(240,242,233,0.4); max-width:90px; line-height:1.3; }

          .bm-section { padding:120px 64px; }
          .bm-section--cream { background:#f0f2e9; color:#0a0a0a; }
          .bm-section--dark  { background:#0a0a0a; color:#f0f2e9; }
          .bm-section--lime  { background:#d3fa53; color:#0a0a0a; }
          .bm-section--white { background:#fff; color:#0a0a0a; }
          .bm-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:#5a7a00; margin-bottom:20px; }
          .bm-section--dark .bm-label { color:#d3fa53; }
          .bm-sec-title { font-family:'Archivo Black',sans-serif; font-size:clamp(32px,4vw,60px); line-height:1.0; letter-spacing:-0.02em; text-transform:uppercase; margin-bottom:48px; }
          .bm-body { font-size:clamp(15px,1.3vw,17px); line-height:1.65; color:rgba(10,10,10,0.5); max-width:640px; }
          .bm-section--dark .bm-body { color:rgba(240,242,233,0.55); }
          .bm-img-wrap { margin-top:48px; }
          .bm-img-wrap--narrow { max-width:720px; }

          .bm-cols { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:48px; }
          .bm-card { padding:36px; border-radius:8px; border:1px solid rgba(10,10,10,0.1); background:rgba(255,255,255,0.5); }
          .bm-card-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; margin-bottom:16px; color:#5a7a00; }
          .bm-card--problem .bm-card-tag { color:#c0392b; }
          .bm-card-text { font-size:15px; line-height:1.55; color:rgba(10,10,10,0.7); }
          .bm-list { list-style:none; display:flex; flex-direction:column; gap:10px; margin-top:4px; }
          .bm-list li { font-size:14px; line-height:1.45; color:rgba(10,10,10,0.6); padding-left:16px; position:relative; }
          .bm-list li::before { content:'—'; position:absolute; left:0; color:#5a7a00; font-family:var(--font-geist-mono,monospace); font-size:11px; }

          .bm-pills { display:flex; flex-wrap:wrap; gap:10px; margin-top:32px; }
          .bm-pill { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; padding:10px 18px; border-radius:9999px; border:1px solid rgba(10,10,10,0.1); transition:background 200ms ease; cursor:default; }
          .bm-pill:hover { background:#d3fa53; border-color:#d3fa53; }

          .bm-stats { display:grid; grid-template-columns:repeat(3,1fr); border:1px solid rgba(10,10,10,0.1); border-radius:8px; overflow:hidden; margin-top:48px; }
          .bm-section--dark .bm-stats { border-color:rgba(240,242,233,0.1); }
          .bm-stat { padding:40px 36px; border-right:1px solid rgba(10,10,10,0.1); }
          .bm-section--dark .bm-stat { border-color:rgba(240,242,233,0.1); }
          .bm-stat:last-child { border-right:none; }
          .bm-stat-num { font-family:'Archivo Black',sans-serif; font-size:clamp(40px,5vw,72px); line-height:1; letter-spacing:-0.03em; margin-bottom:12px; }
          .bm-section--dark .bm-stat-num { color:#d3fa53; }
          .bm-stat-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; opacity:0.5; line-height:1.4; }

          .bm-pillars { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:48px; }
          .bm-pillar { padding:40px 32px; border:1px solid rgba(240,242,233,0.1); border-radius:8px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1),border-color 300ms ease; }
          .bm-pillar:hover { transform:translateY(-6px); border-color:#d3fa53; }
          .bm-pillar-num { font-family:'Archivo Black',sans-serif; font-size:40px; color:rgba(240,242,233,0.12); margin-bottom:16px; }
          .bm-pillar-title { font-family:'Archivo Black',sans-serif; font-size:22px; text-transform:uppercase; color:#d3fa53; margin-bottom:12px; }
          .bm-pillar-text { font-size:14px; line-height:1.55; color:rgba(240,242,233,0.55); }

          .bm-swatches { display:grid; grid-template-columns:2fr 1fr 1fr; gap:16px; margin-top:48px; }
          .bm-swatch { border-radius:8px; padding:24px; min-height:160px; display:flex; flex-direction:column; justify-content:flex-end; font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; }
          .bm-swatch strong { font-family:'Archivo Black',sans-serif; font-size:20px; letter-spacing:-0.01em; margin-bottom:4px; font-weight:400; }

          .bm-grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:48px; }

          .bm-quote { font-family:'Archivo Black',sans-serif; font-size:clamp(28px,4vw,56px); line-height:1.05; letter-spacing:-0.02em; text-transform:uppercase; max-width:900px; margin-bottom:32px; }
          .bm-quote em { font-style:normal; background:#0a0a0a; color:#d3fa53; padding:0 10px; }

          .bm-next { display:block; padding:80px 64px; background:#d3fa53; text-decoration:none; color:#0a0a0a; position:relative; overflow:hidden; transition:background 300ms ease; }
          .bm-next:hover { background:#c5f040; }
          .bm-next-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:16px; }
          .bm-next-title { font-family:'Archivo Black',sans-serif; font-size:clamp(36px,5vw,72px); text-transform:uppercase; letter-spacing:-0.02em; line-height:0.95; }
          .bm-next-arrow { position:absolute; right:64px; top:50%; transform:translateY(-50%); font-family:'Archivo Black',sans-serif; font-size:80px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1); }
          .bm-next:hover .bm-next-arrow { transform:translateY(-50%) translateX(16px); }


          .bm-title-main { margin-bottom:56px; }
          .bm-ft-head { display:grid; grid-template-columns:1fr 80px 1fr; font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; margin-bottom:8px; color:rgba(240,242,233,0.4); }
          .bm-ft-head span:last-child { color:#d3fa53; grid-column:3; }
          .bm-fromto .bm-stats { display:block; border:none; border-radius:0; margin-top:0; }
          .bm-ft-row { display:grid; grid-template-columns:1fr 80px 1fr; align-items:center; padding:40px 0; border-top:1px solid rgba(240,242,233,0.1); }
          .bm-ft-num { font-family:'Archivo Black',sans-serif; font-size:clamp(48px,8vw,128px); line-height:0.95; letter-spacing:-0.04em; }
          .bm-ft-from .bm-ft-num { color:rgba(240,242,233,0.18); }
          .bm-ft-to .bm-ft-num { color:#d3fa53; }
          .bm-ft-label { font-size:14px; margin-top:10px; color:rgba(240,242,233,0.5); max-width:260px; }
          .bm-ft-to .bm-ft-label { color:rgba(240,242,233,0.85); }
          .bm-ft-arrow { font-family:'Archivo Black',sans-serif; font-size:40px; color:rgba(240,242,233,0.3); text-align:center; }
          .bm-pillars--light .bm-pillar { border-color:rgba(10,10,10,0.12); padding:48px 32px; }
          .bm-pillars--light .bm-pillar:hover { border-color:#0b8f5a; }
          .bm-pillars--light .bm-pillar-num { color:rgba(10,10,10,0.12); }
          .bm-pillars--light .bm-pillar-title { color:#0a0a0a; font-size:clamp(28px,3.4vw,48px); margin:0; }
          .bm-type { display:flex; align-items:center; gap:32px; margin-top:48px; }
          .bm-type-aa { font-family:'Archivo Black',sans-serif; font-size:clamp(80px,12vw,180px); line-height:0.9; letter-spacing:-0.04em; color:#0b8f5a; }
          .bm-type-name { font-family:'Archivo Black',sans-serif; font-size:32px; text-transform:uppercase; }
          .bm-type-meta { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; opacity:0.5; margin-top:6px; }
          .bm-bento { display:grid; grid-template-columns:2fr 1fr; grid-template-rows:auto auto; gap:16px; margin-top:48px; }
          .bm-bento-big { grid-row:span 2; }
          .bm-bento-big > div { height:100%; min-height:320px; aspect-ratio:auto !important; }
          @media (max-width:900px) {
            .bm-ft-head { display:none; }
            .bm-ft-row { grid-template-columns:1fr; gap:8px; }
            .bm-ft-arrow { display:none; }
            .bm-bento { grid-template-columns:1fr; }
            .bm-bento-big { grid-row:auto; }
          }
          @media (max-width:900px) {
            .bm-hero { padding:100px 24px 48px; }
            .bm-hero-content, .bm-cols, .bm-exec, .bm-stats, .bm-pillars, .bm-swatches { grid-template-columns:1fr; gap:32px; }
            .bm-grid3 { grid-template-columns:1fr 1fr; }
            .bm-exec-col { border-right:none; border-bottom:1px solid rgba(240,242,233,0.08); padding:40px 24px; }
            .bm-stat { border-right:none; border-bottom:1px solid rgba(10,10,10,0.1); }
            .bm-section { padding:80px 24px; }
            .bm-next { padding:56px 24px; }
            .bm-next-arrow { display:none; }
          }

          /* ===== AJUSTES v3 ===== */
          .bm-center { text-align:center; }
          .bm-back { border:1px solid rgba(255,255,255,0.85); border-radius:9999px; padding:10px 20px; color:#fff; transition:background 250ms ease,color 250ms ease,border-color 250ms ease; }
          .bm-back:hover { background:#d3fa53; border-color:#d3fa53; color:#0a0a0a; }
          .bm-title-main { text-align:center; font-size:clamp(44px,7vw,112px); }
          .bm-title-main em { display:block; }
          .bm-cover { margin-bottom:72px; }
          .bm-meta-item { padding:28px 32px; }
          .bm-meta-item:first-child { padding-left:0; }
          .bm-meta-bar { margin-top:8px; }

          .bm-fromto .bm-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:0; border:none; margin-top:0; }
          .bm-ft-col { display:flex; flex-direction:column; align-items:center; text-align:center; padding:24px 32px; border-right:1px solid rgba(240,242,233,0.1); }
          .bm-ft-col:last-child { border-right:none; }
          .bm-ft-col .bm-ft-label { margin-left:auto; margin-right:auto; }
          .bm-ft-num { font-size:clamp(56px,8vw,128px); }
          .bm-ft-arrow { font-size:48px; line-height:1; margin:28px 0; color:#d3fa53; }

          .bm-pillars { gap:24px; }
          .bm-pillar { text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:24px; }
          .bm-pillar-icon { width:56px; height:56px; stroke:#0b8f5a; fill:none; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }
          .bm-pillar-title { margin:0; }

          .bm-section--xl { padding-top:160px; padding-bottom:160px; }
          .bm-sec-title--xl { font-size:clamp(48px,8vw,128px); line-height:0.95; margin-bottom:72px; }
          .bm-section--xl .bm-label { font-size:13px; }
          .bm-section--xl .bm-swatch { min-height:240px; }
          .bm-section--xl .bm-type { justify-content:center; margin:72px 0; }
          .bm-section--xl .bm-type-aa { font-size:clamp(120px,18vw,260px); }
          .bm-section--xl .bm-type-name { font-size:clamp(32px,4vw,56px); }

          .bm-section--lime { text-align:center; padding:140px 64px; }
          .bm-quote { max-width:1100px; margin:0 auto; text-transform:none; display:flex; flex-direction:column; gap:12px; align-items:center; }
          .bm-quote-light { font-family:var(--font-geist,'Geist',sans-serif); font-weight:300; font-size:clamp(22px,2.6vw,38px); letter-spacing:-0.01em; line-height:1.2; }
          .bm-quote em { background:none; color:#0a0a0a; padding:0; font-family:'Archivo Black',sans-serif; font-size:clamp(36px,6vw,92px); text-transform:uppercase; line-height:0.98; letter-spacing:-0.03em; }

          .bm-next--emerald { background:#0b8f5a; color:#fff; }
          .bm-next--emerald:hover { background:#09784b; }

          @media (max-width:900px) {
            .bm-meta-item { padding:20px 16px; }
            .bm-fromto .bm-stats { grid-template-columns:1fr; }
            .bm-ft-col { border-right:none; border-bottom:1px solid rgba(240,242,233,0.1); padding:40px 0; }
            .bm-ft-arrow { display:block; }
            .bm-section--xl { padding-top:96px; padding-bottom:96px; }
            .bm-section--lime { padding:96px 24px; }
          }

          /* ===== AJUSTES v4 ===== */
          .bm-title-main { font-size:clamp(34px,5vw,78px); }
          .bm-duo { display:grid; grid-template-columns:1fr 1fr; gap:16px; max-width:560px; margin:0 auto; }
          .bm-sys-row { display:grid; grid-template-columns:1fr auto; gap:48px; align-items:center; }
          .bm-section--xl .bm-swatch { min-height:180px; }
          .bm-section--xl .bm-sys-row .bm-swatches { grid-template-columns:repeat(3,1fr); }
          .bm-section--xl .bm-type { margin:0; justify-content:flex-start; gap:20px; }
          .bm-section--xl .bm-type-aa { font-size:clamp(64px,7vw,104px); }
          .bm-section--xl .bm-type-name { font-size:clamp(20px,2vw,28px); }
          .bm-section--xl .bm-type-meta { max-width:150px; line-height:1.4; }
          .bm-next--cream { background:#f0f2e9; color:#0a0a0a; }
          .bm-next--cream:hover { background:#e4e7da; }
          @media (max-width:900px) {
            .bm-sys-row { grid-template-columns:1fr; gap:32px; }
            .bm-section--xl .bm-sys-row .bm-swatches { grid-template-columns:1fr; }
            .bm-duo { max-width:none; }
          }

          /* ===== BACK: más "clicable" ===== */
          .bm-back { transition:background 250ms ease,color 250ms ease,border-color 250ms ease,opacity 700ms cubic-bezier(0.16,1,0.3,1),transform 350ms cubic-bezier(0.34,1.56,0.64,1); }
          .bm-back.bm-reveal:hover { transform:scale(1.08); }
          .bm-back:hover svg { transform:translateX(-3px) scale(1.3); }
          .bm-back svg { transition:transform 350ms cubic-bezier(0.34,1.56,0.64,1); }

          /* ===== BEAM · contenido real ===== */
          .bm-img { width:100%; display:block; border-radius:6px; }
          .bm-cover--img { aspect-ratio:16/6; border-radius:6px; }
          .bm-cover--img .bm-img { height:100%; object-fit:cover; border-radius:0; }
          .bm-body.bm-center { margin-left:auto; margin-right:auto; }
          .bm-bigquote { max-width:1300px; margin:0 auto; text-align:center; display:flex; flex-direction:column; gap:14px; align-items:center; }
          .bm-bigquote-light { font-family:var(--font-geist,'Geist',sans-serif); font-weight:300; font-size:clamp(22px,2.8vw,40px); line-height:1.2; color:rgba(240,242,233,0.75); max-width:820px; }
          .bm-bigquote em { font-style:normal; font-family:'Archivo Black',sans-serif; text-transform:uppercase; font-size:clamp(26px,5.4vw,84px); line-height:1; letter-spacing:-0.03em; color:#d3fa53; white-space:nowrap; }
          .bm-pillars--light .bm-pillar { gap:14px; padding:48px 28px; }
          .bm-pillar-values { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.12em; color:#5a7a00; }
          .bm-pillar-desc { font-size:14px; line-height:1.5; color:rgba(10,10,10,0.55); max-width:240px; }
          .bm-duo--wide { max-width:1100px; display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:0 auto; }
          .bm-palette { display:grid; grid-template-columns:repeat(6,1fr); gap:12px; }
          .bm-chip { border-radius:8px; padding:20px 16px; min-height:220px; display:flex; flex-direction:column; justify-content:flex-end; font-family:var(--font-geist-mono,monospace); font-size:11px; letter-spacing:0.08em; }
          .bm-chip strong { font-family:'Archivo Black',sans-serif; font-weight:400; font-size:16px; letter-spacing:-0.01em; margin-bottom:4px; }
          .bm-typerow { display:flex; align-items:center; justify-content:center; gap:40px; margin:72px 0; }
          .bm-typerow-aa { font-family:'Archivo',sans-serif; font-weight:700; font-size:clamp(90px,12vw,170px); line-height:0.9; letter-spacing:-0.04em; color:#53563B; }
          .bm-sec-title--md { font-size:clamp(36px,5.6vw,84px); }
          .bm-img-wrap--mid { max-width:900px; margin-left:auto; margin-right:auto; }
          .bm-bento { display:grid; grid-template-columns:repeat(3,1fr); grid-auto-rows:clamp(180px,22vw,320px); gap:16px; }
          .bm-bento .bm-img { height:100%; object-fit:cover; }
          .bm-bento-a { grid-column:1 / span 2; grid-row:1 / span 2; }
          .bm-bento-b { grid-column:3; grid-row:1; }
          .bm-bento-c { grid-column:3; grid-row:2; }
          .bm-bento-d { grid-column:1; grid-row:3; }
          .bm-bento-e { grid-column:2; grid-row:3; }
          .bm-bento-f { grid-column:3; grid-row:3; }
          @media (max-width:900px) {
            .bm-palette { grid-template-columns:repeat(2,1fr); }
            .bm-duo--wide { grid-template-columns:1fr; }
            .bm-typerow { flex-direction:column; gap:16px; text-align:center; }
            .bm-bento { grid-template-columns:1fr 1fr; grid-auto-rows:200px; }
            .bm-bento-a { grid-column:1 / span 2; grid-row:auto; }
            .bm-bento-b, .bm-bento-c, .bm-bento-d, .bm-bento-e, .bm-bento-f { grid-column:auto; grid-row:auto; }
          }

          /* ===== Hover de imágenes ===== */
          .bm-frame { overflow:hidden; border-radius:6px; position:relative; }
          .bm-frame .bm-img, .bm-cover--img .bm-img { transition:transform 1000ms cubic-bezier(0.16,1,0.3,1), filter 600ms ease; will-change:transform; }
          .bm-frame:hover .bm-img { transform:scale(1.06); }
          .bm-duo--wide .bm-frame:hover .bm-img { transform:scale(1.03); }
          .bm-cover--img:hover .bm-img { transform:scale(1.035); }
          .bm-bento .bm-frame { height:100%; }
          .bm-bento:hover .bm-frame:not(:hover) .bm-img { filter:brightness(0.5) saturate(0.7); }
          @media (prefers-reduced-motion: reduce) {
            .bm-frame .bm-img, .bm-cover--img .bm-img { transition:none; }
            .bm-frame:hover .bm-img, .bm-cover--img:hover .bm-img { transform:none; }
          }

          /* ===== BACK FIJO (acompaña el scroll) ===== */
          .bm-back { position:fixed; top:92px; left:32px; z-index:85; margin:0; }
          .bm-hero { padding-top:160px; }
          .bm-back.bm-back--light { color:#0a0a0a; border-color:rgba(10,10,10,0.7); }
          .bm-back.bm-back--light:hover { background:#0a0a0a; border-color:#0a0a0a; color:#fff; }
          @media (max-width:900px) {
            .bm-back { top:84px; left:16px; }
            .bm-hero { padding-top:150px; }
          }

          /* ===== BACK: efecto vidrio (igual que el menú) ===== */
          .bm-back {
            background:rgba(240,242,233,0.1);
            border-color:rgba(255,255,255,0.55);
            -webkit-backdrop-filter:blur(16px) saturate(1.6);
            backdrop-filter:blur(16px) saturate(1.6);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.35), 0 10px 30px -12px rgba(0,0,0,0.35);
          }
          .bm-back.bm-back--light {
            background:rgba(0,0,0,0.07);
            border-color:rgba(10,10,10,0.35);
            box-shadow:inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 30px -12px rgba(0,0,0,0.3);
          }
          .bm-back:hover { background:#d3fa53; border-color:#d3fa53; }
          .bm-back.bm-back--light:hover { background:#0a0a0a; border-color:#0a0a0a; }
        `}</style>

        {/* HERO */}
        <section className="bm-hero" data-nav-theme="dark" data-cursor-theme="dark">
          <Link href="/" className="bm-back bm-reveal" data-cursor="hover">
            <svg viewBox="0 0 14 14"><path d="M9 2L4 7L9 12" /></svg>
            Back
          </Link>
          <h1 className="bm-title-main bm-reveal bm-d2">
            Bringing light<br /><em>to complexity.</em>
          </h1>
          <div className="bm-cover bm-cover--img bm-reveal bm-d3">
            <img src="/projects/beam/cover.jpg" alt="Beam Strategy Group brandbook cover" className="bm-img" />
          </div>
          <div className="bm-meta-bar">
            {[
              { label: 'Client', value: 'Beam Strategy Group' },
              { label: 'Role', value: 'Senior Designer' },
              { label: 'Scope', value: 'Branding · Identity' },
              { label: 'Industry', value: 'Strategic Advisory' },
            ].map((item, i) => (
              <div className="bm-meta-item bm-reveal" key={item.label} style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="bm-meta-label">{item.label}</div>
                <div className="bm-meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* VISION */}
        <section className="bm-section bm-section--dark bm-section--xl" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="bm-label bm-center bm-reveal">Vision</div>
          <div className="bm-bigquote bm-reveal bm-d1">
            <span className="bm-bigquote-light">To be the trusted strategic partner for leaders navigating</span>
            <em>the moments that<br />matter most.</em>
          </div>
          <p className="bm-body bm-center bm-reveal bm-d2" style={{ margin: '56px auto 0' }}>
            Beam guides businesses through complex market, policy and cultural moments — illuminating opportunities, fortifying stakeholder trust and accelerating momentum.
          </p>
        </section>

        {/* APPROACH */}
        <section className="bm-section bm-section--cream" data-nav-theme="light">
          <div className="bm-label bm-center bm-reveal">The Beam approach</div>
          <h2 className="bm-sec-title bm-center bm-reveal bm-d1">Light. Structure.<br />Connection.</h2>
          <div className="bm-pillars bm-pillars--light">
            {[
              { t: 'Light', v: 'Clarity · Perspective', d: 'Bringing light to complexity and revealing what matters.', icon: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>) },
              { t: 'Structure', v: 'Courage · Purpose', d: 'The strength, confidence and rigour to act.', icon: (<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" /></>) },
              { t: 'Connection', v: 'Partnership · Adaptability', d: 'Connecting people, expertise and perspectives.', icon: (<><circle cx="5" cy="12" r="2.2" /><circle cx="19" cy="6" r="2.2" /><circle cx="19" cy="18" r="2.2" /><path d="M7 11l10-4M7 13l10 4" /></>) },
            ].map((p, i) => (
              <div className="bm-pillar bm-reveal" key={p.t} style={{ transitionDelay: `${i * 100}ms` }}>
                <svg className="bm-pillar-icon" viewBox="0 0 24 24">{p.icon}</svg>
                <div className="bm-pillar-title">{p.t}</div>
                <div className="bm-pillar-values">{p.v}</div>
                <p className="bm-pillar-desc">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* THE MARK */}
        <section className="bm-section bm-section--dark bm-section--xl" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="bm-label bm-center bm-reveal">The mark</div>
          <h2 className="bm-sec-title bm-sec-title--xl bm-center bm-reveal bm-d1">A <span style={{ color: '#d3fa53' }}>B</span> cut by<br />a beam of light.</h2>
          <div className="bm-duo bm-duo--wide bm-reveal bm-d2">
            <div className="bm-frame"><img src="/projects/beam/logo.jpg" alt="Beam logo, positive" className="bm-img" /></div>
            <div className="bm-frame"><img src="/projects/beam/logo-negative.jpg" alt="Beam logo, negative" className="bm-img" /></div>
          </div>
          <p className="bm-body bm-center bm-reveal bm-d3" style={{ margin: '48px auto 0' }}>
            Strength and structure in the letterform. Clarity and movement in the cut.
          </p>
        </section>

        {/* SYSTEM */}
        <section className="bm-section bm-section--white bm-section--xl" data-nav-theme="light">
          <div className="bm-label bm-center bm-reveal">Brand identity</div>
          <h2 className="bm-sec-title bm-sec-title--xl bm-center bm-reveal bm-d1">The system</h2>
          <div className="bm-palette bm-reveal bm-d1">
            {[
              { n: 'Ebony', h: '#53563B', l: false },
              { n: 'Walnut', h: '#4A2916', l: false },
              { n: 'Dark Taupe', h: '#2D2A25', l: false },
              { n: 'Maple', h: '#865830', l: false },
              { n: 'Sand', h: '#D8C8AC', l: true },
              { n: 'Linen', h: '#EDE9DF', l: true },
            ].map((c) => (
              <div className="bm-chip" key={c.n} style={{ background: c.h, color: c.l ? '#0a0a0a' : '#fff', border: c.n === 'Linen' ? '1px solid rgba(10,10,10,0.1)' : 'none' }}>
                <strong>{c.n}</strong>{c.h}
              </div>
            ))}
          </div>
          <div className="bm-typerow bm-reveal bm-d2">
            <div className="bm-typerow-aa">Aa</div>
            <div className="bm-typerow-info">
              <div className="bm-type-name" style={{ fontFamily: "'Archivo',sans-serif", fontWeight: 700 }}>Archivo</div>
              <div className="bm-type-meta">Official font · Headlines</div>
              <div className="bm-type-meta" style={{ marginTop: 14 }}>Fallback · Verdana for body</div>
            </div>
          </div>
          <div className="bm-img-wrap bm-reveal bm-d3">
            <div className="bm-frame"><img src="/projects/beam/stationery.jpg" alt="Beam stationery and digital applications" className="bm-img" /></div>
          </div>
        </section>

        {/* IMAGERY */}
        <section className="bm-section bm-section--cream bm-section--xl" data-nav-theme="light">
          <div className="bm-label bm-center bm-reveal">Imagery</div>
          <h2 className="bm-sec-title bm-sec-title--xl bm-sec-title--md bm-center bm-reveal bm-d1">Human. Thoughtful.<br />Natural. Purposeful.</h2>
          <div className="bm-img-wrap bm-img-wrap--mid bm-reveal bm-d2" style={{ marginTop: 0 }}>
            <div className="bm-frame"><img src="/projects/beam/imagery.jpg" alt="Beam imagery style" className="bm-img" /></div>
          </div>
          <p className="bm-body bm-center bm-reveal bm-d3" style={{ margin: '48px auto 0' }}>
            Authentic rather than staged. Sophisticated rather than corporate. Intentional rather than decorative.
          </p>
        </section>

        {/* APPLICATIONS */}
        <section className="bm-section bm-section--dark bm-section--xl" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="bm-label bm-center bm-reveal">Applications</div>
          <h2 className="bm-sec-title bm-sec-title--xl bm-center bm-reveal bm-d1">One identity,<br />everywhere.</h2>
          <div className="bm-bento bm-reveal bm-d2">
            <div className="bm-frame bm-bento-a"><img src="/projects/beam/app-1.jpg" alt="Beam banner" className="bm-img" /></div>
            <div className="bm-frame bm-bento-b"><img src="/projects/beam/app-2.jpg" alt="Beam relief mark" className="bm-img" /></div>
            <div className="bm-frame bm-bento-c"><img src="/projects/beam/app-3.jpg" alt="Beam signage" className="bm-img" /></div>
            <div className="bm-frame bm-bento-d"><img src="/projects/beam/app-4.jpg" alt="Beam mobile" className="bm-img" /></div>
            <div className="bm-frame bm-bento-e"><img src="/projects/beam/app-5.jpg" alt="Beam laptop" className="bm-img" /></div>
            <div className="bm-frame bm-bento-f"><img src="/projects/beam/app-6.jpg" alt="Beam tumbler" className="bm-img" /></div>
          </div>
        </section>

        {/* TAKEAWAY */}
        <section className="bm-section bm-section--lime" data-nav-theme="lime">
          <div className="bm-quote bm-reveal">
            <span className="bm-quote-light">Structured yet fluid. Sophisticated yet warm.</span>
            <em>Confident yet human.</em>
          </div>
        </section>

        <Link href="/work/logofolio" className="bm-next bm-next--cream">
          <div className="bm-next-label">Next project</div>
          <div className="bm-next-title">Logofolio</div>
          <div className="bm-next-arrow">→</div>
        </Link>
      </main>

      <Footer />
    </>
  );
}
