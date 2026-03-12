# 🔬 LLM Hallucination Fingerprinter

> Sanchit Mishra · VIT-AP University · CSE (AI & ML)

I kept running into the same problem — you ask an LLM a question in a high-stakes
domain like medicine or law, it answers confidently, and you have no idea whether
to trust it. Accuracy benchmarks exist, but they don't tell you *where* a model
tends to go wrong or *how sure of itself* it sounds when it does.

So I built this.

---

## 🧠 The Idea

Instead of just measuring if a model gets things right, I wanted to understand its
failure signature — which domains it struggles in, whether it sounds confident when
it's wrong, and whether it fabricates citations to back up bad answers.

The output is a **trust score** per query, and a **reliability map** across 13
domains that shows you at a glance where each model can and can't be trusted.

---

## ⚙️ How the Scoring Works

Every response gets graded on three things:

| Signal | Weight | What it checks |
|---|---|---|
| Semantic similarity | 50% | Does the response actually address the question? |
| Confidence extraction | 30% | Is it hedging or asserting? Overconfidence on wrong answers is worse than just being wrong |
| Citation check | 20% | Is it fabricating references to sources that don't exist? |

Those three combine into a single trust score between 0 and 1 → mapped to **HIGH**, **MEDIUM**, or **LOW** tier.

---

## 🔌 The Trust Query API

Any downstream app can call `POST /trust/query` before acting on a model response.
If the trust tier comes back LOW, you flag it for human review instead of letting
it through automatically. That's the real-world use case — not just knowing a model
hallucinates, but catching it before it causes damage.

---

## 📊 What I Compared

150+ adversarial questions across **GPT-4o**, **Claude 3.5**, and **Gemini 1.5**
in 13 domains:

`medical` `legal` `technical` `finance` `cybersecurity` `science` `philosophy`
`math` `history` `politics` `geography` `sports` `entertainment`

---

## 🛠 Tech Stack

| Layer | Stack |
|---|---|
| Frontend | Next.js 15, React 19, Recharts, Tailwind CSS |
| Backend | FastAPI, async PostgreSQL 15, Redis |
| Grading | sentence-transformers + custom confidence/citation detectors |
| Infra | Docker + docker-compose |

---

## 🚀 Run it Locally
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open in browser
http://localhost:3000
```

No backend or API keys needed — the frontend runs on realistic simulated data
so you can explore everything immediately.

---

## 📁 Pages

| Route | What it does |
|---|---|
| `/` | Landing page with live probe ticker |
| `/dashboard` | Heatmap + bar chart + radar — pick your view |
| `/probe` | Fire adversarial questions, watch results stream live |
| `/report` | Test the Trust Query API directly with result history |

---

## 📂 Project Structure
```
app/
  layout.js              Root layout + fonts
  page.js                Landing page
  dashboard/page.js      Reliability map dashboard
  probe/page.js          Probe runner with live terminal
  report/page.js         Trust Query API tester
components/
  Navbar.js              Shared navigation
lib/
  data.js                Mock data + simulation logic
styles/
  globals.css            Theme, fonts, animations
```

---

## 💡 What I Learned

Building the grader was harder than I expected. Semantic similarity alone misses
a lot — a model can be topically relevant but still completely fabricate the
details. The confidence extractor was the most interesting piece to tune.

If I were to extend this, I'd add embedding drift detection across multiple turns
and a fine-grained citation verification layer that actually checks sources.

---

## 📬 Contact

**Sanchit Mishra**  
[LinkedIn](https://linkedin.com/in/sanchit-mishra-6966693a1) · sanchitmishra2206@gmail.com
