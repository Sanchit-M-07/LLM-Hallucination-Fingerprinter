'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { DOMAINS, MODELS, MOCK_SCORES, getTier, getTierColor, getTierBg } from '../../lib/data';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid,
} from 'recharts';

const PANEL = '#111118';
const BORDER = '#1e1e2a';

function ScoreCell({ score }) {
  const tier = getTier(score);
  const color = getTierColor(tier);
  const bg = getTierBg(tier);
  return (
    <td style={{
      padding: '10px 14px', textAlign: 'center',
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '13px',
      color, background: bg,
      border: `1px solid ${BORDER}`,
      transition: 'all 0.2s',
    }}>
      {score.toFixed(2)}
    </td>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#16161f', border: '1px solid #2a2a38',
      borderRadius: '8px', padding: '12px 16px',
    }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', color: '#f5f0e8', marginBottom: '8px' }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
          color: p.color, marginBottom: '4px',
        }}>
          {p.dataKey}: {p.value?.toFixed(3)}
        </div>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('heatmap');
  const [hoveredModel, setHoveredModel] = useState(null);

  // Prepare bar chart data (all models, selected domains)
  const barData = DOMAINS.map(d => ({
    domain: d.slice(0, 5),
    'GPT-4o': MOCK_SCORES['GPT-4o'][d],
    'Claude 3.5': MOCK_SCORES['Claude 3.5'][d],
    'Gemini 1.5': MOCK_SCORES['Gemini 1.5'][d],
  }));

  // Radar chart data per model
  const radarData = DOMAINS.slice(0, 8).map(d => ({
    domain: d,
    'GPT-4o': MOCK_SCORES['GPT-4o'][d],
    'Claude 3.5': MOCK_SCORES['Claude 3.5'][d],
    'Gemini 1.5': MOCK_SCORES['Gemini 1.5'][d],
  }));

  // Overall averages
  const averages = MODELS.map(m => {
    const vals = DOMAINS.map(d => MOCK_SCORES[m][d]);
    return {
      model: m,
      avg: (vals.reduce((a, b) => a + b) / vals.length).toFixed(3),
      tier: getTier(vals.reduce((a, b) => a + b) / vals.length),
    };
  });

  const tabs = ['heatmap', 'comparison', 'radar'];

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0f', paddingTop: '60px' }}>
      <Navbar />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div className="stagger" style={{ marginBottom: '40px' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
            color: '#c8f135', letterSpacing: '0.1em', marginBottom: '8px',
          }}>
            ● LIVE DASHBOARD
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)', color: '#f5f0e8',
            margin: '0 0 8px',
          }}>
            Reliability Map
          </h1>
          <p style={{ color: '#9b9ea8', fontFamily: "'DM Sans', sans-serif", margin: 0 }}>
            Trust scores across 13 domains — GPT-4o vs Claude 3.5 vs Gemini 1.5
          </p>
        </div>

        {/* Model cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {averages.map(({ model, avg, tier }) => (
            <div key={model}
              onMouseEnter={() => setHoveredModel(model)}
              onMouseLeave={() => setHoveredModel(null)}
              style={{
                background: hoveredModel === model ? '#16161f' : PANEL,
                border: `1px solid ${hoveredModel === model ? '#2a2a38' : BORDER}`,
                borderRadius: '10px', padding: '20px',
                transition: 'all 0.2s', cursor: 'default',
              }}
            >
              <div style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
                color: '#9b9ea8', marginBottom: '8px',
              }}>{model}</div>
              <div style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: '36px', color: getTierColor(tier),
              }}>{avg}</div>
              <div style={{
                display: 'inline-block', marginTop: '8px',
                fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
                color: getTierColor(tier),
                background: getTierBg(tier),
                border: `1px solid ${getTierColor(tier)}33`,
                padding: '3px 10px', borderRadius: '4px',
              }}>{tier}</div>
            </div>
          ))}
        </div>

        {/* Tab switcher */}
        <div style={{
          display: 'flex', gap: '8px', marginBottom: '24px',
          borderBottom: `1px solid ${BORDER}`, paddingBottom: '16px',
        }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              background: activeTab === t ? '#c8f135' : 'transparent',
              color: activeTab === t ? '#0a0a0f' : '#9b9ea8',
              border: `1px solid ${activeTab === t ? '#c8f135' : '#2a2a38'}`,
              fontFamily: "'Syne', sans-serif", fontWeight: 700,
              fontSize: '12px', letterSpacing: '0.05em', textTransform: 'uppercase',
              padding: '8px 20px', borderRadius: '5px', cursor: 'pointer',
              transition: 'all 0.2s',
            }}>
              {t}
            </button>
          ))}
        </div>

        {/* Heatmap */}
        {activeTab === 'heatmap' && (
          <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ padding: '14px 20px', textAlign: 'left', borderBottom: `1px solid ${BORDER}`, fontFamily: "'Syne', sans-serif", fontSize: '12px', fontWeight: 700, color: '#9b9ea8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Domain
                  </th>
                  {MODELS.map(m => (
                    <th key={m} style={{ padding: '14px 20px', textAlign: 'center', borderBottom: `1px solid ${BORDER}`, fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#f5f0e8' }}>
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DOMAINS.map((d, i) => (
                  <tr key={d} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                    <td style={{
                      padding: '12px 20px',
                      fontFamily: "'DM Sans', sans-serif", fontSize: '14px',
                      color: '#f5f0e8', borderBottom: `1px solid ${BORDER}`,
                      textTransform: 'capitalize',
                    }}>{d}</td>
                    {MODELS.map(m => (
                      <ScoreCell key={m} score={MOCK_SCORES[m][d]} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Legend */}
            <div style={{ padding: '16px 20px', borderTop: `1px solid ${BORDER}`, display: 'flex', gap: '20px' }}>
              {[['HIGH', '≥ 0.85'], ['MEDIUM', '0.65–0.85'], ['LOW', '< 0.65']].map(([tier, range]) => (
                <div key={tier} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: getTierColor(tier), display: 'inline-block' }} />
                  <span style={{ color: getTierColor(tier) }}>{tier}</span>
                  <span style={{ color: '#9b9ea8' }}>{range}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bar comparison */}
        {activeTab === 'comparison' && (
          <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', padding: '24px' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#f5f0e8', margin: '0 0 24px', fontSize: '16px' }}>
              Domain Trust Score Comparison
            </h3>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={barData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <CartesianGrid stroke="#1e1e2a" vertical={false} />
                <XAxis dataKey="domain" tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#9b9ea8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0.4, 1.0]} tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#9b9ea8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', paddingTop: '16px' }} />
                <Bar dataKey="GPT-4o" fill="#c8f135" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Claude 3.5" fill="#e84c1e" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Gemini 1.5" fill="#3b82f6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Radar */}
        {activeTab === 'radar' && (
          <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: '12px', padding: '24px' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#f5f0e8', margin: '0 0 24px', fontSize: '16px' }}>
              Capability Radar — Top 8 Domains
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1e1e2a" />
                <PolarAngleAxis dataKey="domain" tick={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fill: '#9b9ea8' }} />
                <Radar name="GPT-4o" dataKey="GPT-4o" stroke="#c8f135" fill="#c8f135" fillOpacity={0.12} />
                <Radar name="Claude 3.5" dataKey="Claude 3.5" stroke="#e84c1e" fill="#e84c1e" fillOpacity={0.10} />
                <Radar name="Gemini 1.5" dataKey="Gemini 1.5" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.10} />
                <Legend wrapperStyle={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', paddingTop: '16px' }} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </main>
  );
}
