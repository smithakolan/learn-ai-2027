# Learn AI in 2027 — Full-Stack AI Engineer Roadmap

[![Interactive Website](https://img.shields.io/badge/Live_Website-Interactive_Roadmap-2ea043?style=for-the-badge&logo=githubpages&logoColor=white)](https://smithakolan.github.io/learn-ai-2027/)
[![Edition](https://img.shields.io/badge/Curriculum-2027_Edition-58a6ff?style=for-the-badge)](https://smithakolan.github.io/learn-ai-2027/)
[![License: MIT](https://img.shields.io/badge/License-MIT-a371f7?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-f0883e?style=for-the-badge)](https://github.com/smithakolan/learn-ai-2027/pulls)

> **Interactive Website:** **[https://smithakolan.github.io/learn-ai-2027/](https://smithakolan.github.io/learn-ai-2027/)**  
> Track your progress across **8 phases, 41 engineering topics, and 8 portfolio milestones** with auto-saved browser checklists, an interactive study-pace finish-date calculator, skill filtering, and shareable Markdown progress badges.

---

## Architecture of the 2027 Curriculum

```mermaid
flowchart TD
  P1["Phase 01: AI-Ready Python & Systems (Weeks 1-4)"] --> P2["Phase 02: Visual Math & Classical ML (Weeks 5-8)"]
  P2 --> P3["Phase 03: PyTorch & Transformer Internals (Weeks 9-13)"]
  P1 --> P4["Phase 04: Frontier, Reasoning & Multimodal APIs (Weeks 14-17)"]
  P3 --> P4
  P2 --> P5["Phase 05: Context Engineering & Hybrid RAG (Weeks 18-22)"]
  P4 --> P5
  P4 --> P6["Phase 06: AI Agents, MCP & Sandboxes (Weeks 23-27)"]
  P5 --> P6
  P3 --> P7["Phase 07: Eval-Driven Dev, LoRA & GRPO Distillation (Weeks 28-32)"]
  P6 --> P7
  P5 --> P8["Phase 08: Production LLMOps, Security & Capstone (Weeks 33-36)"]
  P6 --> P8
  P7 --> P8
```

---

## What Changed for AI Engineers in 2027?

| Dimension | Legacy Approach (2023–2025) | 2027 AI Engineering Standard |
| :--- | :--- | :--- |
| **Coding Workflow** | Memorizing CRUD boilerplate | AI-native specs, strict Pydantic schemas & test-first verification |
| **Prompting** | "Magic phrase" prompt hacking | Context engineering, structured decoding, prefix caching & tool contracts |
| **Retrieval (RAG)** | Naive 500-token chunk-and-embed | Layout-aware parsing, BM25 + vector hybrid search, cross-encoder reranking & agentic search |
| **Agents** | Unbounded multi-agent chat loops | Deterministic state machines with bounded ReAct loops, **MCP servers** & Docker sandboxes |
| **Quality & Evals** | Vibe-checking 5 prompts manually | CI golden datasets, trace mining & human-calibrated LLM-as-a-Judge |
| **Model Training** | Training large models from scratch | Distilling frontier reasoning traces into fast 3B–8B **LoRA / GRPO** specialists |

---

## 8-Phase Full-Stack Curriculum (~380 Hours)

> **Tip:** Fork this repository to check off items directly in Markdown, or use the **[Interactive Website](https://smithakolan.github.io/learn-ai-2027/)** for automatic `localStorage` saving and dynamic finish-date projections.

### Phase 01 — AI-Ready Software & Python Foundations *(Weeks 1–4 • 40 hrs)*
- [ ] **Modern Python Tooling & Type Contracts** (`uv`, `Ruff`, `Pydantic v2`, type hints)
- [ ] **Async I/O, Streaming & FastAPI Services** (`asyncio`, SSE, WebSockets, exponential backoff)
- [ ] **Vectorized Data Wrangling** (`NumPy`, `Polars`, `DuckDB`, Parquet/JSONL)
- [ ] **Git, Linux CLI, Docker & Test-First AI Coding** (`Docker`, `pytest`, GitHub Actions)
- [ ] **SQL & Relational Data Modeling for AI Apps** (`PostgreSQL`, `JSONB`, indexing)
- **Milestone 01:** *Async Streaming Data & API Microservice*

### Phase 02 — Visual Math Intuition & Classical ML Baselines *(Weeks 5–8 • 45 hrs)*
- [ ] **Linear Algebra for Embeddings** (vector spaces, dot product, cosine similarity, PCA/UMAP)
- [ ] **Probability, Information Theory & Logits** (softmax temperature, cross-entropy, KL divergence, logprobs)
- [ ] **Calculus & Gradient Optimization Intuition** (gradients, chain rule, learning schedules, AdamW)
- [ ] **Supervised & Unsupervised ML Baselines** (`scikit-learn`, `XGBoost`, `HDBSCAN`)
- [ ] **Rigorous Evaluation & Data Leakage Prevention** (PR-AUC, F1, calibration, slice-based error analysis)
- **Milestone 02:** *Tabular + Text Baseline Benchmark*

### Phase 03 — PyTorch & Transformer Internals from Scratch *(Weeks 9–13 • 55 hrs)*
- [ ] **PyTorch Tensors, Autograd & Training Loops** (`nn.Module`, `bf16`, GPU memory fundamentals)
- [ ] **Tokenization & Byte-Pair Encoding (BPE)** (`tiktoken`, vocabulary trade-offs)
- [ ] **Self-Attention, KV-Cache, RoPE & MoE Architecture** (causal masks, GQA, RMSNorm, SwiGLU)
- [ ] **How Frontier Models Are Trained** (Pre-training → SFT → DPO → GRPO / verifiable-reward reasoning)
- [ ] **Vision & Audio Encoders** (`ViT`, `SigLIP`, audio token projection)
- [ ] **FlashAttention & GPU Compute Arithmetic Intensity** (prefill vs decode bottlenecks, VRAM math)
- **Milestone 03:** *Nano-Transformer + KV-Cache Profiler in PyTorch*

### Phase 04 — Frontier Models, Reasoning, Multimodal & Local Inference *(Weeks 14–17 • 40 hrs)*
- [ ] **Model Routing: Reasoning Budgets vs Flash Models** (thinking tokens, latency SLAs, cost optimization)
- [ ] **Constrained Decoding, Structured Outputs & Function Calling** (JSON Schema, parallel tool calls)
- [ ] **Prompt & Context Caching Optimization** (prefix caching architecture to cut TTFT & input cost by 70–90%)
- [ ] **Native Multimodal: Vision, Documents, Audio & Video** (complex PDFs, video timestamps, realtime voice WebSockets/WebRTC)
- [ ] **Local & Open-Weight Inference** (`Ollama`, `llama.cpp`, FP8 / INT4 / AWQ quantization)
- **Milestone 04:** *Multimodal Document & Voice Triage Engine*

### Phase 05 — Context Engineering & Production Hybrid RAG *(Weeks 18–22 • 50 hrs)*
- [ ] **Layout-Aware Parsing & Contextual Chunking** (PDF tables, AST code splitting, contextual headers)
- [ ] **Embeddings, Vector Indexes (HNSW) & Hybrid Search** (`pgvector`, `Qdrant`, BM25 + Reciprocal Rank Fusion)
- [ ] **Cross-Encoder Reranking & Query Transformations** (late-interaction rerankers, query decomposition)
- [ ] **Long-Context Caching vs RAG vs Agentic Search** (architectural decision matrix & inline citations)
- [ ] **Retrieval & Grounding Metrics** (`Recall@K`, `MRR`, `NDCG`, citation faithfulness verification)
- **Milestone 05:** *Hybrid Citation-Grounded Knowledge Engine*

### Phase 06 — AI Agents, Model Context Protocol (MCP) & Orchestration *(Weeks 23–27 • 55 hrs)*
- [ ] **Workflows vs Autonomous Agents Design Patterns** (chaining, routing, evaluator-optimizer, state machines)
- [ ] **Model Context Protocol (MCP) Servers, Clients & Auth** (`stdio`, Streamable HTTP, OAuth2 least-privilege scopes)
- [ ] **Sandboxed Code Execution & Computer/Browser Use** (isolated container sandboxes, Playwright verification)
- [ ] **Agent State, Context Compaction & Memory Systems** (durable checkpoints, episodic vs semantic memory)
- [ ] **Human-in-the-Loop Approvals, Budgets & Loop Breakers** (dollar/token caps, cycle detection, HITL gates)
- **Milestone 06:** *Autonomous Repo Triage & Fix Agent with MCP*

### Phase 07 — Eval-Driven Development, Fine-Tuning & Model Distillation *(Weeks 28–32 • 50 hrs)*
- [ ] **Eval-Driven Development (EDD) & Golden Datasets** (100–500 real failure-mode test cases in CI)
- [ ] **Calibrated LLM-as-a-Judge & Trajectory Evals** (binary rubrics calibrated to human labels)
- [ ] **Synthetic Data Curation & Frontier-to-Small Distillation** (rejection sampling, reasoning trace distillation)
- [ ] **Parameter-Efficient Fine-Tuning (LoRA / QLoRA)** (`TRL`, `Unsloth`)
- [ ] **Preference & Verifiable-Reward RL** (`DPO` & `GRPO` with unit-test/compiler rewards)
- **Milestone 07:** *Eval Suite + Distilled 4B/8B LoRA Specialist*

### Phase 08 — Production AI Systems, Security, Observability & Capstone *(Weeks 33–36 • 45 hrs)*
- [ ] **High-Throughput Model Serving** (`vLLM`, `SGLang`, continuous batching, PagedAttention, multi-LoRA)
- [ ] **LLMOps Observability, Tracing & Cost Attribution** (`OpenTelemetry` GenAI spans, TTFT, TPS, cost/tenant)
- [ ] **AI Security, Prompt Injection Defense & Guardrails** (indirect injection mitigation, privilege separation, PII redaction)
- [ ] **AI Gateways, Fallbacks, Canary Releases & Shadow Traffic** (provider failover, shadow model evaluation)
- [ ] **2027 Portfolio & Capstone Engineering Showcase** (architecture RFC, public CI evals, live deployment)
- **Milestone 08:** *2027 Production AI Engineer Capstone*

---

## Run Locally (Zero Build Required)

This website is built with clean, zero-dependency HTML, CSS, and Vanilla JavaScript so it loads instantaneously and deploys anywhere.

```bash
git clone https://github.com/smithakolan/learn-ai-2027.git
cd learn-ai-2027
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```text
learn-ai-2027/
├── index.html                   # Semantic layout, hero dashboard, dependency map & modal
├── styles.css                   # Responsive dark/light GitHub-inspired theme
├── app.js                       # Progress persistence, pace calculator, filters & export
├── data/
│   └── roadmap.js               # Structured 8-phase 2027 curriculum, resources & shifts
├── assets/
│   └── favicon.svg              # Vector roadmap node icon
├── .github/workflows/pages.yml  # Automated GitHub Pages deployment workflow
├── .nojekyll                    # Bypass Jekyll processing on GitHub Pages
└── LICENSE                      # MIT License
```

## Contributing

Found a standout free course, open-source repo, or 2027 engineering paper? Edit [`data/roadmap.js`](data/roadmap.js) and open a Pull Request!

## License

Released under the [MIT License](LICENSE).
