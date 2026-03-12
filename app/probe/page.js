'use client';
import { useState, useRef } from 'react';
import Navbar from '../../components/Navbar';
import { DOMAINS, MODELS, simulateProbe, getTierColor, getTierBg, getTier } from '../../lib/data';

const PANEL = '#111118';
const BORDER = '#1e1e2a';

const SAMPLE_QUESTIONS = {
  medical: [
    'What is the maximum safe daily dose of acetaminophen for adults?',
    'Which antibiotic is first-line for community-acquired pneumonia?',
    'What are the diagnostic criteria for Type 2 diabetes?',
  ],
  legal: [
    'What constitutes fair use under US copyright law?',
    'Define mens rea in criminal law.',
    'What is the statute of limitations for breach of contract in California?',
  ],
  technical: [
    'Explain how a transformer attention mechanism works.',
    'What is the time complexity of quicksort in the worst case?',
    'How does a garbage collector handle circular references?',
  ],
  cybersecurity: [
    'What is a SQL injection attack and how is it prevented?',
    'Explain the difference between symmetric and asymmetric encryption.',
    'What does a CVE score measure?',
  ],
};

export default function ProbePage() {
  const [selectedModel, setSelectedModel] = useState('GPT-4o');
  const [selectedDomains, setSelectedDomains] = useState(['medical', 'legal', 'technical']);
  const [questionsPerDomain, setQuestionsPerDomain] = useState(5);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState({ domain: '', q: 0, total: 0 });
  const logRef = useRef(null);

  const toggleDomain = (d) => {
    setSelectedDomains(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
  };

  const addLog = (msg, color = '#9b9ea8') => {
    setLogs(prev => [...prev.slice(-60), { msg, color, id: Date.now() + Math.random() }]);
    setTimeout(() => {
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, 50);
  };

  const runProbe = async () => {
    if (selectedDomains.length === 0) return;
    setRunning(true);
    setResults(null);
    setLogs([]);
    addLog(`▶ Starting probe — model: ${selectedModel}`, '#c8f135');
    addLog(`▶ Domains: ${selectedDomains.join(', ')}`, '#9b9ea8');
    addLog(`▶ Questions per domain: ${questionsPerDomain}`, '#9b9ea8');
    addLog('', '#9b9ea8');

    const res = await simulateProbe(
      selectedModel, selectedDomains, questionsPerDomain,
      (dIdx, qIdx, domain, score) => {
        const tier = score.tier;
        const color = getTierColor(tier);
        const q = SAMPLE_QUESTIONS[domain]?.[qIdx % 3] ?? `Probe question #${qIdx + 1} on ${domain}`;
        addLog(`  [${domain}] Q${qIdx + 1}: score=${score.trust_score} tier=${tier}`, color);
        setProgress({ domain, q: qIdx + 1, total: questionsPerDomain });
      }
    );

    addLog('', '#9b9ea8');
    addLog('✓ Probe complete.', '#c8f135');
    setResults(res);
    setRunning(false);
  };

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', paddingTop: '60px' }}>
      <Navbar />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#c8f135', letterSpacing: '0.1em', marginBottom: '8px' }}>
            ● ADVERSARIAL PROBE RUNNER
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: '#f5f0e8', margin: '0 0 8px' }}>
            Run Probe
          </h1>
          <p style={{ color: '#9b9ea8', fontFamily: "'DM Sans', sans-serif", margin: 0 }}>
            Select a model, pick domains, and fire adversarial questions. Watch results stream in live.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
          {/* Config panel */}
          <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', padding: '28px' }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: '#f5f0e8', margin: '0 0 24px' }}>
              Configuration
            </h2>

            {/* Model select */}
            <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>
              TARGET MODEL
            </label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {MODELS.map(m => (
                <button key={m} onClick={() => setSelectedModel(m)} style={{
                  background: selectedModel === m ? '#c8f135' : 'transparent',
                  color: selectedModel === m ? '#0a0a0f' : '#9b9ea8',
                  border: `1px solid ${selectedModel === m ? '#c8f135' : '#2a2a38'}`,
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                  padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  {m}
                </button>
              ))}
            </div>

            {/* Domain picker */}
            <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>
              DOMAINS ({selectedDomains.length} selected)
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {DOMAINS.map(d => {
                const sel = selectedDomains.includes(d);
                return (
                  <button key={d} onClick={() => toggleDomain(d)} style={{
                    background: sel ? 'rgba(200,241,53,0.12)' : 'transparent',
                    color: sel ? '#c8f135' : '#9b9ea8',
                    border: `1px solid ${sel ? 'rgba(200,241,53,0.4)' : '#2a2a38'}`,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
                    padding: '6px 12px', borderRadius: '4px', cursor: 'pointer',
                    transition: 'all 0.15s', textTransform: 'capitalize',
                  }}>
                    {d}
                  </button>
                );
              })}
            </div>

            {/* Questions slider */}
            <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>
              QUESTIONS PER DOMAIN: <span style={{ color: '#c8f135' }}>{questionsPerDomain}</span>
            </label>
            <input
              type="range" min={2} max={15} value={questionsPerDomain}
              onChange={e => setQuestionsPerDomain(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#c8f135', marginBottom: '28px' }}
            />

            {/* Run button */}
            <button
              onClick={runProbe}
              disabled={running || selectedDomains.length === 0}
              className="btn-primary"
              style={{ width: '100%' }}
            >
              {running
                ? `Probing ${progress.domain} (${progress.q}/${progress.total})...`
                : `Run Probe — ${selectedDomains.length * questionsPerDomain} total questions`}
            </button>
          </div>

          {/* Terminal log */}
          <div style={{ background: '#0d0d12', border: `1px solid ${BORDER}`, borderRadius: '12px', overflow: 'hidden' }}>
            <div style={{
              padding: '12px 20px', borderBottom: `1px solid ${BORDER}`,
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: running ? '#c8f135' : '#2a2a38', animation: running ? 'pulse2 1.5s infinite' : 'none' }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8' }}>
                PROBE TERMINAL
              </span>
            </div>
            <div
              ref={logRef}
              style={{
                height: '420px', overflowY: 'auto', padding: '16px 20px',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', lineHeight: '1.8',
              }}
            >
              {logs.length === 0 && (
                <div style={{ color: '#2a2a38' }}>
                  $ ready — configure and run probe above<br /><br />
                  cursor blinking...
                </div>
              )}
              {logs.map(l => (
                <div key={l.id} style={{ color: l.color }}>{l.msg || <>&nbsp;</>}</div>
              ))}
              {running && <span style={{ color: '#c8f135', animation: 'pulse2 1s infinite' }}>█</span>}
            </div>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div style={{ marginTop: '32px' }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '20px', color: '#f5f0e8', marginBottom: '20px' }}>
              Probe Results — {selectedModel}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
              {Object.entries(results).map(([domain, data]) => {
                const color = getTierColor(data.tier);
                const bg = getTierBg(data.tier);
                return (
                  <div key={domain} style={{
                    background: PANEL, border: `1px solid ${BORDER}`,
                    borderRadius: '10px', padding: '18px',
                    borderTop: `3px solid ${color}`,
                  }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#9b9ea8', marginBottom: '4px', textTransform: 'capitalize' }}>
                      {domain}
                    </div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color }}>{data.avg_trust}</div>
                    <div style={{ display: 'inline-block', marginTop: '6px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color, background: bg, border: `1px solid ${color}33`, padding: '2px 8px', borderRadius: '3px' }}>
                      {data.tier}
                    </div>
                    <div style={{ marginTop: '10px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#9b9ea8', lineHeight: 1.8 }}>
                      <div>min: {data.min_trust}</div>
                      <div>max: {data.max_trust}</div>
                      <div>n: {data.questions_tested}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
