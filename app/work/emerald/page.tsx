'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { NavFloating } from '@/components/sections/nav-floating';
import { Footer } from '@/components/sections/footer';

export default function EmeraldPage() {
  useEffect(() => {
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
    document.querySelectorAll('.em-stats, .em-exec').forEach((el) => statObserver.observe(el));

    return () => { observer.disconnect(); statObserver.disconnect(); };
  }, []);

  const PlaceholderIcon = () => (
    <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'currentColor', fill: 'none', strokeWidth: 1.2, opacity: 0.4 }}>
      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
    </svg>
  );

  const Placeholder = ({ ratio, label, dark }: { ratio: string; label: string; dark?: boolean }) => (
    <div
      style={{
        aspectRatio: ratio, padding: 24,
        background: dark ? 'rgba(240,242,233,0.04)' : 'rgba(10,10,10,0.04)',
        border: `1px solid ${dark ? 'rgba(240,242,233,0.08)' : 'rgba(10,10,10,0.08)'}`,
        borderRadius: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12,
        color: dark ? 'rgba(240,242,233,0.2)' : 'rgba(10,10,10,0.2)',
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

          .em-hero { min-height:100vh; background:#0a0a0a; color:#f0f2e9; padding:120px 64px 64px; display:flex; flex-direction:column; }
          .em-back { display:inline-flex; align-items:center; gap:8px; font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; text-decoration:none; color:rgba(240,242,233,0.45); margin-bottom:48px; transition:color 250ms ease; align-self:flex-start; }
          .em-back:hover { color:#d3fa53; }
          .em-back svg { width:12px; height:12px; stroke:currentColor; fill:none; stroke-width:2; transition:transform 250ms ease; }
          .em-back:hover svg { transform:translateX(-3px); }
          .em-eyebrow { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.4); display:flex; align-items:center; gap:10px; margin-bottom:48px; }
          .em-eyebrow::before { content:''; width:6px; height:6px; background:#d3fa53; border-radius:50%; display:inline-block; }
          .em-hero-content { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:end; margin-bottom:64px; }
          .em-title-main { font-family:'Archivo Black',sans-serif; font-size:clamp(44px,5.6vw,92px); line-height:0.95; letter-spacing:-0.02em; text-transform:uppercase; }
          .em-title-main em { font-style:normal; color:#d3fa53; display:block; }
          .em-subtitle { font-size:clamp(15px,1.4vw,18px); line-height:1.6; color:rgba(240,242,233,0.55); max-width:420px; align-self:end; }
          .em-cover { width:100%; border-radius:4px; overflow:hidden; margin-bottom:64px; }
          .em-meta-bar { display:flex; border-top:1px solid rgba(240,242,233,0.1); flex-wrap:wrap; }
          .em-meta-item { flex:1; min-width:160px; padding:24px 0; border-right:1px solid rgba(240,242,233,0.1); }
          .em-meta-item:last-child { border-right:none; }
          .em-meta-label { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; color:rgba(240,242,233,0.35); margin-bottom:8px; }
          .em-meta-value { font-size:14px; font-weight:500; color:#f0f2e9; }

          .em-exec { display:grid; grid-template-columns:1fr 1fr 1fr; background:#0a0a0a; border-bottom:1px solid rgba(240,242,233,0.08); }
          .em-exec-col { padding:56px 48px; border-right:1px solid rgba(240,242,233,0.08); }
          .em-exec-col:last-child { border-right:none; }
          .em-exec-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.16em; display:flex; align-items:center; gap:8px; margin-bottom:20px; color:rgba(240,242,233,0.4); }
          .em-exec-dot { width:6px; height:6px; border-radius:50%; display:inline-block; }
          .em-exec-text { font-size:15px; line-height:1.6; color:rgba(240,242,233,0.7); margin-bottom:24px; }
          .em-exec-kpis { display:flex; gap:20px; flex-wrap:wrap; }
          .em-exec-kpi { display:flex; flex-direction:column; gap:2px; }
          .em-kpi-num { font-family:'Archivo Black',sans-serif; font-size:28px; color:#d3fa53; letter-spacing:-0.02em; }
          .em-kpi-label { font-family:var(--font-geist-mono,monospace); font-size:9px; text-transform:uppercase; letter-spacing:0.08em; color:rgba(240,242,233,0.4); max-width:90px; line-height:1.3; }

          .em-section { padding:120px 64px; }
          .em-section--cream { background:#f0f2e9; color:#0a0a0a; }
          .em-section--dark  { background:#0a0a0a; color:#f0f2e9; }
          .em-section--lime  { background:#d3fa53; color:#0a0a0a; }
          .em-section--white { background:#fff; color:#0a0a0a; }
          .em-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; color:#5a7a00; margin-bottom:20px; }
          .em-section--dark .em-label { color:#d3fa53; }
          .em-sec-title { font-family:'Archivo Black',sans-serif; font-size:clamp(32px,4vw,60px); line-height:1.0; letter-spacing:-0.02em; text-transform:uppercase; margin-bottom:48px; }
          .em-body { font-size:clamp(15px,1.3vw,17px); line-height:1.65; color:rgba(10,10,10,0.5); max-width:640px; }
          .em-section--dark .em-body { color:rgba(240,242,233,0.55); }
          .em-img-wrap { margin-top:48px; }
          .em-img-wrap--narrow { max-width:720px; }

          .em-cols { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-top:48px; }
          .em-card { padding:36px; border-radius:8px; border:1px solid rgba(10,10,10,0.1); background:rgba(255,255,255,0.5); }
          .em-card-tag { font-family:var(--font-geist-mono,monospace); font-size:10px; text-transform:uppercase; letter-spacing:0.14em; margin-bottom:16px; color:#5a7a00; }
          .em-card--problem .em-card-tag { color:#c0392b; }
          .em-card-text { font-size:15px; line-height:1.55; color:rgba(10,10,10,0.7); }
          .em-list { list-style:none; display:flex; flex-direction:column; gap:10px; margin-top:4px; }
          .em-list li { font-size:14px; line-height:1.45; color:rgba(10,10,10,0.6); padding-left:16px; position:relative; }
          .em-list li::before { content:'—'; position:absolute; left:0; color:#5a7a00; font-family:var(--font-geist-mono,monospace); font-size:11px; }

          .em-pills { display:flex; flex-wrap:wrap; gap:10px; margin-top:32px; }
          .em-pill { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; padding:10px 18px; border-radius:9999px; border:1px solid rgba(10,10,10,0.1); transition:background 200ms ease; cursor:default; }
          .em-pill:hover { background:#d3fa53; border-color:#d3fa53; }

          .em-stats { display:grid; grid-template-columns:repeat(3,1fr); border:1px solid rgba(10,10,10,0.1); border-radius:8px; overflow:hidden; margin-top:48px; }
          .em-section--dark .em-stats { border-color:rgba(240,242,233,0.1); }
          .em-stat { padding:40px 36px; border-right:1px solid rgba(10,10,10,0.1); }
          .em-section--dark .em-stat { border-color:rgba(240,242,233,0.1); }
          .em-stat:last-child { border-right:none; }
          .em-stat-num { font-family:'Archivo Black',sans-serif; font-size:clamp(40px,5vw,72px); line-height:1; letter-spacing:-0.03em; margin-bottom:12px; }
          .em-section--dark .em-stat-num { color:#d3fa53; }
          .em-stat-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; opacity:0.5; line-height:1.4; }

          .em-pillars { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:48px; }
          .em-pillar { padding:40px 32px; border:1px solid rgba(240,242,233,0.1); border-radius:8px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1),border-color 300ms ease; }
          .em-pillar:hover { transform:translateY(-6px); border-color:#d3fa53; }
          .em-pillar-num { font-family:'Archivo Black',sans-serif; font-size:40px; color:rgba(240,242,233,0.12); margin-bottom:16px; }
          .em-pillar-title { font-family:'Archivo Black',sans-serif; font-size:22px; text-transform:uppercase; color:#d3fa53; margin-bottom:12px; }
          .em-pillar-text { font-size:14px; line-height:1.55; color:rgba(240,242,233,0.55); }

          .em-swatches { display:grid; grid-template-columns:2fr 1fr 1fr; gap:16px; margin-top:48px; }
          .em-swatch { border-radius:8px; padding:24px; min-height:160px; display:flex; flex-direction:column; justify-content:flex-end; font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.1em; }
          .em-swatch strong { font-family:'Archivo Black',sans-serif; font-size:20px; letter-spacing:-0.01em; margin-bottom:4px; font-weight:400; }

          .em-grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:48px; }

          .em-quote { font-family:'Archivo Black',sans-serif; font-size:clamp(28px,4vw,56px); line-height:1.05; letter-spacing:-0.02em; text-transform:uppercase; max-width:900px; margin-bottom:32px; }
          .em-quote em { font-style:normal; background:#0a0a0a; color:#d3fa53; padding:0 10px; }

          .em-next { display:block; padding:80px 64px; background:#d3fa53; text-decoration:none; color:#0a0a0a; position:relative; overflow:hidden; transition:background 300ms ease; }
          .em-next:hover { background:#c5f040; }
          .em-next-label { font-family:var(--font-geist-mono,monospace); font-size:11px; text-transform:uppercase; letter-spacing:0.14em; opacity:0.5; margin-bottom:16px; }
          .em-next-title { font-family:'Archivo Black',sans-serif; font-size:clamp(36px,5vw,72px); text-transform:uppercase; letter-spacing:-0.02em; line-height:0.95; }
          .em-next-arrow { position:absolute; right:64px; top:50%; transform:translateY(-50%); font-family:'Archivo Black',sans-serif; font-size:80px; transition:transform 400ms cubic-bezier(0.16,1,0.3,1); }
          .em-next:hover .em-next-arrow { transform:translateY(-50%) translateX(16px); }

          @media (max-width:900px) {
            .em-hero { padding:100px 24px 48px; }
            .em-hero-content, .em-cols, .em-exec, .em-stats, .em-pillars, .em-swatches { grid-template-columns:1fr; gap:32px; }
            .em-grid3 { grid-template-columns:1fr 1fr; }
            .em-exec-col { border-right:none; border-bottom:1px solid rgba(240,242,233,0.08); padding:40px 24px; }
            .em-stat { border-right:none; border-bottom:1px solid rgba(10,10,10,0.1); }
            .em-section { padding:80px 24px; }
            .em-next { padding:56px 24px; }
            .em-next-arrow { display:none; }
          }
        `}</style>

        {/* HERO */}
        <section className="em-hero" data-nav-theme="dark" data-cursor-theme="dark">
          <Link href="/" className="em-back em-reveal">
            <svg viewBox="0 0 14 14"><path d="M9 2L4 7L9 12" /></svg>
            Back
          </Link>
          <div className="em-eyebrow em-reveal em-d1">Branding Case Study · 2025</div>
          <div className="em-hero-content">
            <h1 className="em-title-main em-reveal em-d2">
              A brand that earns trust<br /><em>before a word is spoken.</em>
            </h1>
            <p className="em-subtitle em-reveal em-d3">
              Emerald Clinical Trials needed a visual system for a new brand direction, built around clarity, trust and long-term scalability.
            </p>
          </div>
          <div className="em-cover em-reveal em-d4">
            <Placeholder dark ratio="16/5.5" label="Hero brand mockup.png" />
          </div>
          <div className="em-meta-bar">
            {[
              { label: 'Client', value: 'Emerald Clinical' },
              { label: 'Year', value: '2025' },
              { label: 'Role', value: 'Senior Designer' },
              { label: 'Scope', value: 'Branding' },
              { label: 'Industry', value: 'Healthcare' },
            ].map((item, i) => (
              <div className="em-meta-item em-reveal" key={item.label} style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="em-meta-label">{item.label}</div>
                <div className="em-meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* EXEC SUMMARY */}
        <section className="em-exec" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="em-exec-col em-reveal">
            <div className="em-exec-tag"><span className="em-exec-dot" style={{ background: '#ef4444' }} />Problem</div>
            <p className="em-exec-text">An inconsistent, undifferentiated identity with low brand recall in a field where trust is everything.</p>
            <div className="em-exec-kpis">
              <div className="em-exec-kpi"><span className="em-kpi-num em-count">42%</span><span className="em-kpi-label">Couldn&apos;t recall the brand after 24h</span></div>
            </div>
          </div>
          <div className="em-exec-col em-reveal em-d1">
            <div className="em-exec-tag"><span className="em-exec-dot" style={{ background: '#d3fa53' }} />Approach</div>
            <p className="em-exec-text">Research first, then three pillars — Trust, Clarity, Human Approach — translated into a modular logo and a scalable system.</p>
            <div className="em-exec-kpis">
              <div className="em-exec-kpi"><span className="em-kpi-num">3</span><span className="em-kpi-label">Strategic pillars</span></div>
            </div>
          </div>
          <div className="em-exec-col em-reveal em-d2">
            <div className="em-exec-tag"><span className="em-exec-dot" style={{ background: '#d3fa53' }} />Result</div>
            <p className="em-exec-text">A recognizable, consistent and human healthcare brand across every channel.</p>
            <div className="em-exec-kpis">
              <div className="em-exec-kpi"><span className="em-kpi-num em-count">+38%</span><span className="em-kpi-label">Brand recall</span></div>
              <div className="em-exec-kpi"><span className="em-kpi-num em-count">+73%</span><span className="em-kpi-label">Consistency</span></div>
            </div>
          </div>
        </section>

        {/* BRIEF */}
        <section className="em-section em-section--cream" data-nav-theme="light">
          <div className="em-label em-reveal">The Brief</div>
          <h2 className="em-sec-title em-reveal em-d1">Credible, recognizable,<br />consistent.</h2>
          <div className="em-cols">
            <div className="em-card em-card--goal em-reveal em-d1">
              <div className="em-card-tag">Goals</div>
              <ul className="em-list">
                <li>Establish the company as a credible, recognizable healthcare brand</li>
                <li>Build trust through consistent visuals</li>
              </ul>
            </div>
            <div className="em-card em-card--problem em-reveal em-d2">
              <div className="em-card-tag">Problem</div>
              <p className="em-card-text">Inconsistent, undifferentiated identity with low brand recall.</p>
            </div>
          </div>
        </section>

        {/* 01 DISCOVERY */}
        <section className="em-section em-section--white" data-nav-theme="light">
          <div className="em-label em-reveal">01 — Discovery</div>
          <h2 className="em-sec-title em-reveal em-d1">Speed over<br />exhaustive docs.</h2>
          <p className="em-body em-reveal em-d2">A lean discovery phase to understand the market and the people the brand needed to win over.</p>
          <div className="em-pills em-reveal em-d3">
            {['Customer journey mapping', 'Market research', 'Personas', 'Prototype testing'].map((m) => (
              <span className="em-pill" key={m}>{m}</span>
            ))}
          </div>
          <div className="em-img-wrap em-img-wrap--narrow em-reveal em-d3">
            <Placeholder ratio="16/7" label="Discovery.png" />
          </div>
        </section>

        {/* 02 RESEARCH */}
        <section className="em-section em-section--cream" data-nav-theme="light">
          <div className="em-label em-reveal">02 — Research &amp; Insights</div>
          <h2 className="em-sec-title em-reveal em-d1">What people<br />actually said.</h2>
          <div className="em-stats em-reveal em-d2">
            <div className="em-stat"><div className="em-stat-num em-count">42%</div><div className="em-stat-label">Couldn&apos;t recall the brand after 24 hours</div></div>
            <div className="em-stat"><div className="em-stat-num em-count">65%</div><div className="em-stat-label">Saw visual inconsistency across assets</div></div>
            <div className="em-stat"><div className="em-stat-num em-count">54%</div><div className="em-stat-label">Called the brand &quot;cold&quot; or &quot;too corporate&quot;</div></div>
          </div>
        </section>

        {/* 03 STRATEGY */}
        <section className="em-section em-section--dark" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="em-label em-reveal">03 — Strategy &amp; Direction</div>
          <h2 className="em-sec-title em-reveal em-d1">Three pillars.</h2>
          <div className="em-pillars">
            {[
              { n: '01', t: 'Trust', d: 'Reliability and credibility in every touchpoint.' },
              { n: '02', t: 'Clarity', d: 'Simple, legible communication for a complex field.' },
              { n: '03', t: 'Human Approach', d: 'Warmth that counters the “cold” perception.' },
            ].map((p, i) => (
              <div className="em-pillar em-reveal" key={p.n} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="em-pillar-num">{p.n}</div>
                <div className="em-pillar-title">{p.t}</div>
                <p className="em-pillar-text">{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 CONCEPT */}
        <section className="em-section em-section--cream" data-nav-theme="light">
          <div className="em-label em-reveal">04 — Concept Development</div>
          <h2 className="em-sec-title em-reveal em-d1">An E that is<br />also a cross.</h2>
          <p className="em-body em-reveal em-d2">The logo is built on a modular grid that forms both an &quot;E&quot; for Emerald and a cross, the universal sign of healthcare.</p>
          <div className="em-grid3 em-reveal em-d3">
            <Placeholder ratio="1/1" label="Logo grid.png" />
            <Placeholder ratio="1/1" label="Logo E.png" />
            <Placeholder ratio="1/1" label="Logo cross.png" />
          </div>
        </section>

        {/* 05 BRAND SYSTEM */}
        <section className="em-section em-section--white" data-nav-theme="light">
          <div className="em-label em-reveal">05 — Brand System</div>
          <h2 className="em-sec-title em-reveal em-d1">Color &amp; type.</h2>
          <div className="em-swatches em-reveal em-d2">
            <div className="em-swatch" style={{ background: '#0b8f5a', color: '#fff' }}><strong>Emerald</strong>Primary</div>
            <div className="em-swatch" style={{ background: '#e8f1f5', color: '#0a0a0a' }}><strong>Cloud</strong>Support</div>
            <div className="em-swatch" style={{ background: '#0d1b2a', color: '#fff' }}><strong>Midnight</strong>Support</div>
          </div>
          <p className="em-body em-reveal em-d3" style={{ marginTop: 40 }}>
            Primary typeface: <strong>Sinter</strong> — a geometric, humanist sans in five weights.
          </p>
          <div className="em-img-wrap em-reveal em-d3">
            <Placeholder ratio="16/6" label="Typography Sinter.png" />
          </div>
        </section>

        {/* 06 APPLICATIONS */}
        <section className="em-section em-section--dark" data-nav-theme="dark" data-cursor-theme="dark">
          <div className="em-label em-reveal">06 — Applications</div>
          <h2 className="em-sec-title em-reveal em-d1">One system,<br />every channel.</h2>
          <div className="em-pills em-reveal em-d2">
            {['Marketing collateral', 'Business cards', 'Signage', 'Digital interfaces', 'Mobile', 'Social media'].map((m) => (
              <span className="em-pill" key={m} style={{ borderColor: 'rgba(240,242,233,0.15)', color: 'rgba(240,242,233,0.7)' }}>{m}</span>
            ))}
          </div>
          <div className="em-grid3 em-reveal em-d3">
            <Placeholder dark ratio="4/3" label="Collateral.png" />
            <Placeholder dark ratio="4/3" label="Business cards.png" />
            <Placeholder dark ratio="4/3" label="Signage.png" />
            <Placeholder dark ratio="4/3" label="Digital.png" />
            <Placeholder dark ratio="4/3" label="Mobile.png" />
            <Placeholder dark ratio="4/3" label="Social.png" />
          </div>
        </section>

        {/* 07 RESULTS */}
        <section className="em-section em-section--cream" data-nav-theme="light">
          <div className="em-label em-reveal">07 — Results</div>
          <h2 className="em-sec-title em-reveal em-d1">Measurable<br />trust.</h2>
          <div className="em-stats em-reveal em-d2">
            <div className="em-stat"><div className="em-stat-num em-count">+38%</div><div className="em-stat-label">Brand recall at 24 hours</div></div>
            <div className="em-stat"><div className="em-stat-num em-count">+73%</div><div className="em-stat-label">Brand consistency across channels</div></div>
            <div className="em-stat"><div className="em-stat-num em-count">+41%</div><div className="em-stat-label">Shift toward &quot;trustworthy&quot; and &quot;human&quot;</div></div>
          </div>
        </section>

        {/* 08 TAKEAWAYS */}
        <section className="em-section em-section--lime" data-nav-theme="lime">
          <div className="em-label em-reveal">08 — Takeaways</div>
          <div className="em-quote em-reveal em-d1">
            Good branding makes people feel <em>safe, confident and understood.</em>
          </div>
          <p className="em-body em-reveal em-d2" style={{ color: 'rgba(10,10,10,0.65)' }}>From the very first interaction.</p>
        </section>

        <Link href="/work/beam" className="em-next">
          <div className="em-next-label">Next project</div>
          <div className="em-next-title">Beam</div>
          <div className="em-next-arrow">→</div>
        </Link>
      </main>

      <Footer />
    </>
  );
}
