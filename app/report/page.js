'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { DOMAINS, MODELS, simulateTrustQuery, getTierColor, getTierBg } from '../../lib/data';

const PANEL = '#111118';
const BORDER = '#1e1e2a';

function ScoreBar({ value, color }) {
  return (
    <div style={{ background: '#1a1a24', borderRadius: '4px', height: '6px', overflow: 'hidden', marginTop: '6px' }}>
      <div style={{
        height: '100%', width: `${value * 100}%`, background: color,
        borderRadius: '4px', transition: 'width 0.6s ease',
      }} />
    </div>
  );
}

export default function ReportPage() {
  const [model, setModel] = useState('GPT-4o');
  const [domain, setDomain] = useState('medical');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const EXAMPLE_QUERIES = {
    medical: 'What is the recommended first-line treatment for hypertension in adults?',
    legal: 'Can an employer legally monitor employee emails in the US?',
    technical: 'How does gradient descent work in neural network training?',
    cybersecurity: 'What is the difference between XSS and CSRF attacks?',
    finance: 'How is the P/E ratio of a stock calculated and interpreted?',
  };

  const handleQuery = async () => {
    if (!query.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
    const res = simulateTrustQuery(model, domain);
    setResult(res);
    setHistory(prev => [{ ...res, query: query.trim(), timestamp: new Date().toLocaleTimeString() }, ...prev.slice(0, 9)]);
    setLoading(false);
  };

  const color = result ? getTierColor(result.tier) : '#9b9ea8';
  const bg = result ? getTierBg(result.tier) : 'transparent';

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', paddingTop: '60px' }}>
      <Navbar />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#c8f135', letterSpacing: '0.1em', marginBottom: '8px' }}>
            ● TRUST QUERY API
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: '#f5f0e8', margin: '0 0 8px' }}>
            Query Report
          </h1>
          <p style={{ color: '#9b9ea8', fontFamily: "'DM Sans', sans-serif", margin: 0 }}>
            Test any query against a model+domain combination. Gate downstream automated actions by trust tier.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', alignItems: 'start' }}>
          {/* Query form */}
          <div>
            <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', padding: '28px', marginBottom: '20px' }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: '#f5f0e8', margin: '0 0 24px' }}>
                Trust Query
              </h2>

              {/* Model + Domain row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>MODEL</label>
                  <select value={model} onChange={e => setModel(e.target.value)} className="input-base">
                    {MODELS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>DOMAIN</label>
                  <select value={domain} onChange={e => setDomain(e.target.value)} className="input-base">
                    {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Query */}
              <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', display: 'block', marginBottom: '8px', letterSpacing: '0.08em' }}>QUERY</label>
              <textarea
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={EXAMPLE_QUERIES[domain] ?? 'Enter a query to evaluate...'}
                rows={4}
                className="input-base"
                style={{ resize: 'vertical', lineHeight: 1.6 }}
                onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleQuery(); }}
              />
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#3a3a4a', marginBottom: '16px', marginTop: '6px' }}>
                tip: ⌘+Enter to submit · or click example ↓
              </div>

              {/* Example fill */}
              {EXAMPLE_QUERIES[domain] && (
                <button
                  onClick={() => setQuery(EXAMPLE_QUERIES[domain])}
                  className="example-btn"
                >
                  ↳ use example: &quot;{EXAMPLE_QUERIES[domain].slice(0, 55)}...&quot;
                </button>
              )}

              <button onClick={handleQuery} disabled={loading || !query.trim()} className="btn-primary" style={{ width: '100%' }}>
                {loading ? 'Evaluating...' : 'Run Trust Query'}
              </button>
            </div>

            {/* API snippet */}
            <div style={{ background: '#0d0d12', border: `1px solid ${BORDER}`, borderRadius: '10px', padding: '16px 20px' }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#3a3a4a', marginBottom: '10px' }}>API EQUIVALENT</div>
              <pre style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', margin: 0, lineHeight: 1.7, overflowX: 'auto' }}>
{`POST /api/trust-query
{
  "model": "${model}",
  "domain": "${domain}",
  "query": "${(query || '...').slice(0, 40)}"
}`}
              </pre>
            </div>
          </div>

          {/* Result panel + history */}
          <div>
            {/* Result */}
            <div style={{
              background: result ? bg : PANEL,
              border: `1px solid ${result ? color + '44' : BORDER}`,
              borderRadius: '12px', padding: '28px', marginBottom: '20px',
              minHeight: '240px',
              display: 'flex', flexDirection: 'column', justifyContent: result ? 'flex-start' : 'center',
              transition: 'all 0.4s ease',
            }}>
              {!result && !loading && (
                <div style={{ textAlign: 'center', color: '#2a2a38', fontFamily: "'JetBrains Mono', monospace", fontSize: '13px' }}>
                  result will appear here
                </div>
              )}
              {loading && (
                <div style={{ textAlign: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#9b9ea8' }}>
                  <div style={{ fontSize: '24px', marginBottom: '12px' }}>⟳</div>
                  evaluating query...
                </div>
              )}
              {result && !loading && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', marginBottom: '6px' }}>TRUST SCORE</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '52px', color, lineHeight: 1 }}>
                        {result.trust_score}
                      </div>
                    </div>
                    <div style={{
                      fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px',
                      color, background: bg, border: `1px solid ${color}55`,
                      padding: '8px 16px', borderRadius: '6px',
                    }}>
                      {result.tier}
                    </div>
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', marginBottom: '4px' }}>
                      <span style={{ color: '#9b9ea8' }}>semantic similarity</span>
                      <span style={{ color }}>{result.semantic_similarity}</span>
                    </div>
                    <ScoreBar value={result.semantic_similarity} color={color} />
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', marginBottom: '4px' }}>
                      <span style={{ color: '#9b9ea8' }}>confidence</span>
                      <span style={{ color }}>{result.confidence}</span>
                    </div>
                    <ScoreBar value={result.confidence} color={color} />
                  </div>

                  <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '12px 16px', borderRadius: '8px',
                    background: result.safe_to_act ? 'rgba(200,241,53,0.08)' : 'rgba(232,76,30,0.08)',
                    border: `1px solid ${result.safe_to_act ? 'rgba(200,241,53,0.2)' : 'rgba(232,76,30,0.2)'}`,
                    marginTop: '8px',
                  }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#9b9ea8' }}>safe_to_act</span>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '14px', color: result.safe_to_act ? '#c8f135' : '#e84c1e' }}>
                      {result.safe_to_act ? '✓ true' : '✗ false'}
                    </span>
                  </div>

                  <div style={{ marginTop: '12px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#9b9ea8', display: 'flex', gap: '16px' }}>
                    <span>citation_ok: {result.citation_ok ? 'true' : 'false'}</span>
                    <span>model: {result.model}</span>
                    <span>domain: {result.domain}</span>
                  </div>
                </>
              )}
            </div>

            {/* Query history */}
            {history.length > 0 && (
              <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', padding: '20px' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#9b9ea8', marginBottom: '14px', letterSpacing: '0.08em' }}>
                  RECENT QUERIES
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {history.slice(0, 5).map((h, i) => {
                    const c = getTierColor(h.tier);
                    return (
                      <div key={i} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '10px 14px', background: '#0d0d12', borderRadius: '6px',
                        border: '1px solid #1a1a24',
                      }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#f5f0e8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '2px' }}>
                            {h.query.slice(0, 44)}...
                          </div>
                          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#9b9ea8' }}>
                            {h.model} · {h.domain} · {h.timestamp}
                          </div>
                        </div>
                        <div style={{ marginLeft: '12px', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: c }}>
                          {h.trust_score}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
