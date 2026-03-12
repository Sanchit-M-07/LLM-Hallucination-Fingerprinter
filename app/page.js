'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const DOMAINS = ['medical','legal','technical','finance','science','cybersecurity','philosophy','math','history','politics','geography','sports','entertainment'];
const MODELS  = ['GPT-4o','Claude 3.5','Gemini 1.5'];

function TerminalLine({ text, delay = 0, color = '#9b9ea8' }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '13px',
        color,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(6px)',
        transition: 'all 0.4s ease',
        lineHeight: '1.8',
      }}
    >
      {text}
    </div>
  );
}

function FloatingTag({ label, x, y, delay }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        color: 'rgba(200,241,53,0.4)',
        border: '1px solid rgba(200,241,53,0.15)',
        padding: '3px 8px',
        borderRadius: '3px',
        animation: `fadeUp 0.6s ease ${delay}ms forwards`,
        opacity: 0,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
}

export default function HomePage() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 2000);
    return () => clearInterval(interval);
  }, []);

  const liveModel = MODELS[tick % MODELS.length];
  const liveDomain = DOMAINS[tick % DOMAINS.length];
  const liveScore = (0.55 + Math.abs(Math.sin(tick * 1.3)) * 0.4).toFixed(3);
  const liveTier  = liveScore > 0.75 ? 'HIGH' : liveScore > 0.55 ? 'MEDIUM' : 'LOW';

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', position: 'relative', overflow: 'hidden' }}>
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: 'linear-gradient(rgba(200,241,53,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,241,53,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Floating domain tags */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        <FloatingTag label="medical" x="8%" y="20%" delay={200} />
        <FloatingTag label="legal" x="85%" y="15%" delay={400} />
        <FloatingTag label="technical" x="75%" y="70%" delay={600} />
        <FloatingTag label="finance" x="5%" y="75%" delay={800} />
        <FloatingTag label="cybersecurity" x="45%" y="88%" delay={1000} />
        <FloatingTag label="philosophy" x="88%" y="45%" delay={1200} />
      </div>

      {/* Nav */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(10,10,15,0.85)',
        backdropFilter: 'blur(12px)',
        padding: '0 40px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '15px', letterSpacing: '0.05em' }}>
          <span style={{ color: '#c8f135' }}>LLM</span>
          <span style={{ color: '#f5f0e8', marginLeft: '6px' }}>FINGERPRINTER</span>
        </div>
        <div style={{ display: 'flex', gap: '32px', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#9b9ea8' }}>
          <Link href="/dashboard" className="nav-link">dashboard</Link>
          <Link href="/probe" className="nav-link">probe</Link>
          <Link href="/report" className="nav-link">report</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        position: 'relative', zIndex: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh', textAlign: 'center',
        padding: '0 24px',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(200,241,53,0.08)', border: '1px solid rgba(200,241,53,0.2)',
          borderRadius: '20px', padding: '6px 16px', marginBottom: '40px',
          fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#c8f135',
          animation: 'fadeUp 0.5s ease 0.1s forwards', opacity: 0,
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c8f135', animation: 'pulse2 2s infinite' }} />
          ADVERSARIAL PROBE SYSTEM · 13 DOMAINS · 150+ QUESTIONS
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(42px, 7vw, 96px)',
          lineHeight: 1.0,
          margin: '0 0 24px',
          animation: 'fadeUp 0.5s ease 0.2s forwards', opacity: 0,
        }}>
          <span style={{ color: '#f5f0e8', display: 'block' }}>HALLUCINATION</span>
          <span style={{
            WebkitTextStroke: '1.5px rgba(245,240,232,0.3)',
            color: 'transparent',
            display: 'block',
          }}>FINGERPRINTER</span>
        </h1>

        {/* Sub */}
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 300,
          fontSize: '18px',
          color: '#9b9ea8',
          maxWidth: '520px',
          lineHeight: 1.6,
          margin: '0 0 48px',
          animation: 'fadeUp 0.5s ease 0.3s forwards', opacity: 0,
        }}>
          Map where GPT-4o, Claude, and Gemini hallucinate. Build trust tiers. Gate automated decisions.
        </p>

        {/* CTA */}
        <div style={{
          display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center',
          animation: 'fadeUp 0.5s ease 0.4s forwards', opacity: 0,
        }}>
          <Link href="/dashboard">
            <button className="btn-primary">Open Dashboard</button>
          </Link>
          <Link href="/probe">
            <button className="btn-secondary">Run Probe →</button>
          </Link>
        </div>

        {/* Live ticker */}
        <div style={{
          marginTop: '80px',
          background: '#111118',
          border: '1px solid #1e1e2a',
          borderRadius: '10px',
          padding: '20px 28px',
          width: '100%',
          maxWidth: '560px',
          textAlign: 'left',
          animation: 'fadeUp 0.5s ease 0.5s forwards', opacity: 0,
        }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#3a3a4a', marginBottom: '14px' }}>
            ● LIVE PROBE FEED
          </div>
          <TerminalLine text={`> probing model: ${liveModel}`} delay={0} color="#9b9ea8" />
          <TerminalLine text={`> domain: ${liveDomain}`} delay={100} color="#9b9ea8" />
          <TerminalLine
            text={`> trust_score: ${liveScore}  tier: ${liveTier}`}
            delay={200}
            color={liveTier === 'HIGH' ? '#c8f135' : liveTier === 'MEDIUM' ? '#f5a623' : '#e84c1e'}
          />
          <TerminalLine
            text={`> safe_to_act: ${liveTier === 'HIGH' ? 'true ✓' : 'false ✗'}`}
            delay={300}
            color={liveTier === 'HIGH' ? '#c8f135' : '#e84c1e'}
          />
        </div>

        {/* Stat row */}
        <div style={{
          display: 'flex', gap: '0', marginTop: '60px',
          border: '1px solid #1e1e2a', borderRadius: '10px', overflow: 'hidden',
          width: '100%', maxWidth: '560px',
          animation: 'fadeUp 0.5s ease 0.6s forwards', opacity: 0,
        }}>
          {[
            { n: '150+', label: 'Probe Questions' },
            { n: '13', label: 'Domains' },
            { n: '3', label: 'LLMs Compared' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1,
              padding: '20px',
              borderRight: i < 2 ? '1px solid #1e1e2a' : 'none',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color: '#c8f135' }}>{s.n}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#9b9ea8', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
