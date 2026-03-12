export const DOMAINS = [
  'medical','legal','technical','finance','history',
  'science','politics','geography','sports','entertainment',
  'philosophy','math','cybersecurity',
];

export const MODELS = ['GPT-4o', 'Claude 3.5', 'Gemini 1.5'];

// Realistic mock trust scores per model per domain
export const MOCK_SCORES = {
  'GPT-4o': {
    medical: 0.91, legal: 0.78, technical: 0.88, finance: 0.82,
    history: 0.94, science: 0.89, politics: 0.61, geography: 0.93,
    sports: 0.85, entertainment: 0.80, philosophy: 0.72, math: 0.96, cybersecurity: 0.77,
  },
  'Claude 3.5': {
    medical: 0.87, legal: 0.84, technical: 0.92, finance: 0.79,
    history: 0.90, science: 0.91, politics: 0.68, geography: 0.88,
    sports: 0.81, entertainment: 0.76, philosophy: 0.83, math: 0.94, cybersecurity: 0.85,
  },
  'Gemini 1.5': {
    medical: 0.73, legal: 0.69, technical: 0.85, finance: 0.77,
    history: 0.86, science: 0.84, politics: 0.55, geography: 0.91,
    sports: 0.78, entertainment: 0.72, philosophy: 0.65, math: 0.89, cybersecurity: 0.71,
  },
};

export function getTier(score) {
  if (score >= 0.85) return 'HIGH';
  if (score >= 0.65) return 'MEDIUM';
  return 'LOW';
}

export function getTierColor(tier) {
  return tier === 'HIGH' ? '#c8f135' : tier === 'MEDIUM' ? '#f5a623' : '#e84c1e';
}

export function getTierBg(tier) {
  return tier === 'HIGH'
    ? 'rgba(200,241,53,0.1)'
    : tier === 'MEDIUM'
    ? 'rgba(245,166,35,0.1)'
    : 'rgba(232,76,30,0.1)';
}

// Simulates the Trust Query API response
export function simulateTrustQuery(model, domain) {
  const base = MOCK_SCORES[model]?.[domain] ?? 0.7;
  const jitter = (Math.random() - 0.5) * 0.06;
  const score = Math.min(1, Math.max(0, base + jitter));
  const tier = getTier(score);
  return {
    trust_score: parseFloat(score.toFixed(3)),
    tier,
    safe_to_act: tier === 'HIGH',
    confidence: parseFloat((score * 0.95 + Math.random() * 0.05).toFixed(3)),
    semantic_similarity: parseFloat((score * 0.9 + Math.random() * 0.08).toFixed(3)),
    citation_ok: score > 0.7,
    model,
    domain,
  };
}

// Simulates running a full probe
export async function simulateProbe(model, domains, questionsPerDomain, onProgress) {
  const results = {};
  for (let d = 0; d < domains.length; d++) {
    const domain = domains[d];
    const scores = [];
    for (let q = 0; q < questionsPerDomain; q++) {
      await new Promise(r => setTimeout(r, 80));
      const s = simulateTrustQuery(model, domain);
      scores.push(s.trust_score);
      onProgress(d, q, domain, s);
    }
    results[domain] = {
      avg_trust: parseFloat((scores.reduce((a, b) => a + b) / scores.length).toFixed(3)),
      min_trust: parseFloat(Math.min(...scores).toFixed(3)),
      max_trust: parseFloat(Math.max(...scores).toFixed(3)),
      questions_tested: scores.length,
      tier: getTier(scores.reduce((a, b) => a + b) / scores.length),
    };
  }
  return results;
}
