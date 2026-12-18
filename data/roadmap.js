// 2027 Full-Stack AI Engineer Roadmap Data
// Zero-build ES module / global dataset for the interactive roadmap website

window.ROADMAP_DATA = {
  meta: {
    title: "Learn AI in 2027",
    subtitle: "The Open-Source Full-Stack AI Engineer Roadmap",
    repoUrl: "https://github.com/smithakolan/learn-ai-2027",
    pagesUrl: "https://smithakolan.github.io/learn-ai-2027/",
    lastUpdated: "2027 Edition",
    totalWeeksDefault: 36,
    defaultHoursPerWeek: 10
  },

  shifts2027: [
    {
      oldWay: "Memorizing boilerplate syntax & manual CRUD",
      newWay: "AI-native engineering: system specs, strict type contracts & automated verification",
      tag: "Workflow"
    },
    {
      oldWay: "Prompt-hacking 'magic phrases'",
      newWay: "Context engineering, structured schemas, tool contracts & eval-driven iteration",
      tag: "Prompting → Context"
    },
    {
      oldWay: "Naive 500-token chunk-and-embed RAG",
      newWay: "Hybrid BM25 + dense search, cross-encoder reranking, agentic query loops & prefix caching",
      tag: "Retrieval"
    },
    {
      oldWay: "Unbounded multi-agent chat rooms",
      newWay: "Deterministic workflows with bounded ReAct loops, MCP tool servers & sandboxed execution",
      tag: "Agents & MCP"
    },
    {
      oldWay: "Vibe-checking outputs on 5 manual prompts",
      newWay: "CI/CD golden datasets, trace mining, calibrated LLM-as-a-Judge & production telemetry",
      tag: "Evals"
    },
    {
      oldWay: "Pre-training giant models from scratch",
      newWay: "LoRA/QLoRA distillation, DPO/GRPO with verifiable rewards & quantized 3B–8B specialists",
      tag: "Post-Training"
    }
  ],

  techStack2027: [
    { category: "Core Language & Packaging", items: ["Python 3.12+", "uv", "Ruff", "Pydantic v2", "FastAPI", "asyncio"] },
    { category: "Data & Classical ML", items: ["NumPy", "Polars", "DuckDB", "scikit-learn", "XGBoost"] },
    { category: "Deep Learning & Local Models", items: ["PyTorch", "Hugging Face", "tiktoken", "Ollama", "llama.cpp"] },
    { category: "Model APIs & Multimodal", items: ["Google Gemini SDK", "OpenAI SDK", "Anthropic SDK", "WebSockets / WebRTC Live APIs"] },
    { category: "Retrieval & Storage", items: ["PostgreSQL + pgvector", "Qdrant", "BM25 / Hybrid Search", "Cross-Encoder Rerankers"] },
    { category: "Agents & Tool Protocols", items: ["Model Context Protocol (MCP)", "LangGraph / PydanticAI", "Docker Sandboxes"] },
    { category: "Evals & Post-Training", items: ["Inspect AI / Promptfoo / Braintrust", "TRL", "Unsloth", "LoRA / GRPO"] },
    { category: "Production & LLMOps", items: ["vLLM / SGLang", "OpenTelemetry", "LiteLLM / AI Gateways", "GitHub Actions"] }
  ],

  phases: [
    {
      id: "phase-1",
      number: "01",
      shortTitle: "Python & Engineering",
      title: "AI-Ready Software & Python Foundations",
      weeks: "Weeks 1–4",
      hours: 40,
      color: "#58a6ff",
      dependencies: [],
      summary: "Modern AI engineering is 70% systems engineering. Master async Python, strict data schemas, fast packaging, and containerization before touching neural networks.",
      why2027: "In 2027, LLM apps run hundreds of concurrent streaming I/O calls, tool invocations, and structured schema validations. Synchronous notebook code collapses in production.",
      topics: [
        {
          id: "p1-t1",
          title: "Modern Python Tooling & Type Contracts",
          priority: "core",
          category: "code",
          hours: 8,
          description: "Set up reproducible environments with uv, lint/format with Ruff, and enforce runtime data schemas using Python type hints and Pydantic v2.",
          skills: ["uv", "Pydantic v2", "Type Hints", "Ruff"]
        },
        {
          id: "p1-t2",
          title: "Async I/O, Streaming & FastAPI Services",
          priority: "core",
          category: "systems",
          hours: 10,
          description: "Build non-blocking endpoints with asyncio, Server-Sent Events (SSE), WebSockets, retries with exponential backoff, and rate-limit handling.",
          skills: ["asyncio", "FastAPI", "SSE", "httpx"]
        },
        {
          id: "p1-t3",
          title: "Vectorized Data Wrangling (NumPy, Polars & DuckDB)",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Manipulate JSONL, Parquet, and embedding arrays without slow Python loops. Query million-row datasets locally in milliseconds with DuckDB and Polars.",
          skills: ["NumPy", "Polars", "DuckDB", "Parquet/JSONL"]
        },
        {
          id: "p1-t4",
          title: "Git, Linux CLI, Docker & Test-First AI Coding",
          priority: "core",
          category: "systems",
          hours: 6,
          description: "Containerize Python services, manage secrets safely, write pytest suites, and steer AI coding agents using clear specs and automated verification.",
          skills: ["Docker", "pytest", "GitHub Actions", "CLI"]
        },
        {
          id: "p1-t5",
          title: "SQL & Relational Data Modeling for AI Apps",
          priority: "recommended",
          category: "systems",
          hours: 6,
          description: "Design Postgres schemas for conversation threads, tool call logs, feedback events, and JSONB metadata.",
          skills: ["PostgreSQL", "JSONB", "Indexing"]
        }
      ],
      milestone: {
        id: "m-1",
        title: "Async Streaming Data & API Microservice",
        deliverable: "A Dockerized FastAPI service managed with uv that ingests JSONL datasets via Polars, validates schemas with Pydantic v2, streams SSE responses, and runs pytest in GitHub Actions."
      },
      resources: [
        { title: "FastAPI Official Tutorial", type: "Docs", url: "https://fastapi.tiangolo.com/tutorial/" },
        { title: "Astral uv Documentation", type: "Docs", url: "https://docs.astral.sh/uv/" },
        { title: "Pydantic v2 Documentation", type: "Docs", url: "https://docs.pydantic.dev/latest/" },
        { title: "From Python to Numpy (Nicolas Rougier)", type: "Book (Free)", url: "https://www.labri.fr/perso/nrougier/from-python-to-numpy/" }
      ]
    },
    {
      id: "phase-2",
      number: "02",
      shortTitle: "Math & Classical ML",
      title: "Visual Math Intuition & Classical ML Baselines",
      weeks: "Weeks 5–8",
      hours: 45,
      color: "#3fb950",
      dependencies: ["phase-1"],
      summary: "Build geometric intuition for high-dimensional vectors, probability, and optimization—plus the discipline to beat fancy models with fast classical baselines.",
      why2027: "Embeddings, cosine similarity, log-probabilities, cross-entropy loss, and precision/recall tradeoffs power every RAG pipeline, classifier, and LLM evaluation suite.",
      topics: [
        {
          id: "p2-t1",
          title: "Linear Algebra for Embeddings",
          priority: "core",
          category: "theory",
          hours: 10,
          description: "Understand vector spaces, dot products, cosine similarity, matrix multiplication shapes, projections, and dimensionality reduction (PCA / UMAP).",
          skills: ["Vectors", "Dot Product", "Cosine Similarity", "PCA"]
        },
        {
          id: "p2-t2",
          title: "Probability, Information Theory & Logits",
          priority: "core",
          category: "theory",
          hours: 9,
          description: "Master conditional probability, softmax temperature, entropy, cross-entropy loss, KL divergence, and calibration of predicted probabilities.",
          skills: ["Softmax", "Cross-Entropy", "KL Divergence", "Logprobs"]
        },
        {
          id: "p2-t3",
          title: "Calculus & Gradient Optimization Intuition",
          priority: "core",
          category: "theory",
          hours: 8,
          description: "Grasp partial derivatives, the chain rule, backpropagation intuition, learning rate schedules, weight decay, and AdamW.",
          skills: ["Gradients", "Chain Rule", "AdamW", "Loss Surfaces"]
        },
        {
          id: "p2-t4",
          title: "Supervised & Unsupervised ML Baselines",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Train logistic regression, random forests, XGBoost/LightGBM, and k-means/HDBSCAN clustering. Know when gradient boosted trees beat deep learning on tabular data.",
          skills: ["scikit-learn", "XGBoost", "HDBSCAN"]
        },
        {
          id: "p2-t5",
          title: "Rigorous Evaluation & Data Leakage Prevention",
          priority: "core",
          category: "theory",
          hours: 8,
          description: "Design stratified/temporal splits, measure Precision, Recall, F1, PR-AUC, calibration curves, and slice-based error analysis.",
          skills: ["PR-AUC", "F1", "Error Slicing", "Data Leakage"]
        }
      ],
      milestone: {
        id: "m-2",
        title: "Tabular + Text Baseline Benchmark",
        deliverable: "A reproducible ticket-triage benchmark comparing TF-IDF + Logistic Regression, XGBoost, and dense embeddings + linear probe with full confusion matrix and error-slice report."
      },
      resources: [
        { title: "3Blue1Brown — Essence of Linear Algebra", type: "Video Series", url: "https://www.3blue1brown.com/topics/linear-algebra" },
        { title: "StatQuest with Josh Starmer — Machine Learning", type: "Video Series", url: "https://statquest.org/video-index/" },
        { title: "scikit-learn User Guide", type: "Docs", url: "https://scikit-learn.org/stable/user_guide.html" },
        { title: "Mathematics for Machine Learning (Deisenroth et al.)", type: "Book (Free PDF)", url: "https://mml-book.github.io/" }
      ]
    },
    {
      id: "phase-3",
      number: "03",
      shortTitle: "Deep Learning & Transformers",
      title: "PyTorch & Transformer Internals from Scratch",
      weeks: "Weeks 9–13",
      hours: 55,
      color: "#a371f7",
      dependencies: ["phase-2"],
      summary: "Open the black box. Write autograd, tokenization, multi-head attention, and a working mini-Transformer in PyTorch so inference bottlenecks and model behavior make total sense.",
      why2027: "Understanding KV-caches, RoPE positional encodings, GQA, Mixture-of-Experts (MoE), and post-training stages tells you why context costs scale quadratically and how reasoning tokens work.",
      topics: [
        {
          id: "p3-t1",
          title: "PyTorch Tensors, Autograd & Training Loops",
          priority: "core",
          category: "code",
          hours: 12,
          description: "Build custom nn.Modules, DataLoaders, mixed-precision (bf16/fp16) training loops, gradient clipping, and checkpointing.",
          skills: ["PyTorch", "autograd", "bf16", "GPU Memory"]
        },
        {
          id: "p3-t2",
          title: "Tokenization & Byte-Pair Encoding (BPE)",
          priority: "core",
          category: "code",
          hours: 7,
          description: "Implement BPE from scratch and inspect modern tokenizers. Understand why tokenization impacts arithmetic, multilingual cost, and structured output glitches.",
          skills: ["BPE", "tiktoken", "Vocabularies"]
        },
        {
          id: "p3-t3",
          title: "Self-Attention, KV-Cache, RoPE & MoE Architecture",
          priority: "core",
          category: "theory",
          hours: 14,
          description: "Code scaled dot-product attention, causal masks, Residual + RMSNorm, SwiGLU, Rotary Embeddings (RoPE), Grouped-Query Attention (GQA), and KV-caching.",
          skills: ["Self-Attention", "KV-Cache", "RoPE", "GQA / MoE"]
        },
        {
          id: "p3-t4",
          title: "How Frontier Models Are Trained (Pre-train → SFT → RL)",
          priority: "core",
          category: "theory",
          hours: 10,
          description: "Trace the lifecycle of modern models: web-scale pre-training, Supervised Fine-Tuning (SFT), preference optimization (RLHF/DPO), and RL with verifiable rewards (GRPO) for test-time reasoning.",
          skills: ["Pre-training", "SFT", "DPO", "GRPO / Reasoning"]
        },
        {
          id: "p3-t5",
          title: "Vision & Audio Encoders (ViT, Whisper & Multimodal Projectors)",
          priority: "recommended",
          category: "theory",
          hours: 8,
          description: "Understand how image patches, audio spectrograms, and video frames are projected into shared token spaces.",
          skills: ["ViT", "CLIP/SigLIP", "Audio Tokens"]
        },
        {
          id: "p3-t6",
          title: "FlashAttention & GPU Compute Arithmetic Intensity",
          priority: "advanced",
          category: "systems",
          hours: 4,
          description: "Calculate VRAM requirements for weights, activations, and KV-cache; distinguish compute-bound prefill vs memory-bandwidth-bound decode.",
          skills: ["VRAM Math", "Prefill vs Decode", "FlashAttention"]
        }
      ],
      milestone: {
        id: "m-3",
        title: "Nano-Transformer + KV-Cache Profiler in PyTorch",
        deliverable: "Train a character/BPE GPT model from scratch in PyTorch, add KV-cached autoregressive decoding, and benchmark tokens/sec with and without KV-cache."
      },
      resources: [
        { title: "Andrej Karpathy — Neural Networks: Zero to Hero", type: "Course (Free)", url: "https://karpathy.ai/zero-to-hero.html" },
        { title: "PyTorch Official Tutorials", type: "Docs", url: "https://pytorch.org/tutorials/" },
        { title: "The Illustrated Transformer (Jay Alammar)", type: "Visual Guide", url: "https://jalammar.github.io/illustrated-transformer/" },
        { title: "Hugging Face Smol Training Playbook / LLM Course", type: "Course (Free)", url: "https://huggingface.co/learn" }
      ]
    },
    {
      id: "phase-4",
      number: "04",
      shortTitle: "Foundation & Multimodal APIs",
      title: "Frontier Models, Reasoning, Multimodal & Local Inference",
      weeks: "Weeks 14–17",
      hours: 40,
      color: "#f0883e",
      dependencies: ["phase-1", "phase-3"],
      summary: "Master frontier APIs and open-weight local models: thinking budgets, guaranteed structured outputs, context caching, native vision/audio/video, and realtime streaming.",
      why2027: "2027 applications are natively multimodal and route dynamically between deep reasoning models, sub-second flash models, and quantized local models.",
      topics: [
        {
          id: "p4-t1",
          title: "Model Routing: Reasoning Budgets vs Flash Models",
          priority: "core",
          category: "systems",
          hours: 8,
          description: "Choose and route across frontier reasoning models, low-latency flash models, and open-weight models based on task complexity, latency SLA, and cost per 1M tokens.",
          skills: ["Thinking Budgets", "Model Routing", "Latency SLAs"]
        },
        {
          id: "p4-t2",
          title: "Constrained Decoding, Structured Outputs & Function Calling",
          priority: "core",
          category: "code",
          hours: 9,
          description: "Enforce 100% schema-compliant JSON outputs with Pydantic schemas, design unambiguous tool definitions, and handle parallel tool calls.",
          skills: ["JSON Schema", "Structured Outputs", "Tool Calling"]
        },
        {
          id: "p4-t3",
          title: "Prompt & Context Caching Optimization",
          priority: "core",
          category: "systems",
          hours: 6,
          description: "Structure system prompts, static tool lists, and reference corpora for automatic/explicit prefix caching to cut input cost and TTFT by 70–90%.",
          skills: ["Prefix Caching", "TTFT", "Prompt Architecture"]
        },
        {
          id: "p4-t4",
          title: "Native Multimodal: Vision, Documents, Audio & Video",
          priority: "core",
          category: "code",
          hours: 9,
          description: "Extract structured tables/charts from complex PDFs, analyze video timelines with timestamps, and build bidirectional low-latency voice experiences over WebSockets/WebRTC.",
          skills: ["Document Vision", "Video Understanding", "Live Voice APIs"]
        },
        {
          id: "p4-t5",
          title: "Local & Open-Weight Inference (Ollama, llama.cpp, Quantization)",
          priority: "recommended",
          category: "systems",
          hours: 8,
          description: "Run open-weight models (Gemma, Llama, Qwen, DeepSeek, Mistral) locally; evaluate GGUF, AWQ, and FP8 quantization quality tradeoffs.",
          skills: ["Ollama", "llama.cpp", "FP8 / INT4 Quantization"]
        }
      ],
      milestone: {
        id: "m-4",
        title: "Multimodal Document & Voice Triage Engine",
        deliverable: "An app that ingests PDFs, images, or voice clips, extracts validated Pydantic records using prefix caching, and falls back to a local open-weight model offline."
      },
      resources: [
        { title: "Google Gemini API Documentation", type: "Docs", url: "https://ai.google.dev/gemini-api/docs" },
        { title: "Anthropic Prompt & Context Engineering Guide", type: "Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
        { title: "OpenAI Platform Guides (Structured Outputs & Realtime)", type: "Docs", url: "https://platform.openai.com/docs/guides" },
        { title: "llama.cpp GitHub Repository", type: "Open Source", url: "https://github.com/ggml-org/llama.cpp" }
      ]
    },
    {
      id: "phase-5",
      number: "05",
      shortTitle: "Context Engineering & RAG",
      title: "Context Engineering & Production Hybrid RAG",
      weeks: "Weeks 18–22",
      hours: 50,
      color: "#d29922",
      dependencies: ["phase-2", "phase-4"],
      summary: "Move far beyond naive tutorial RAG. Engineer end-to-end context pipelines combining layout-aware ingestion, hybrid lexical + vector search, reranking, and retrieval evals.",
      why2027: "Even with 1M+ token context windows, stuffing raw databases into every prompt destroys latency and signal-to-noise. Precision context assembly remains a core differentiator.",
      topics: [
        {
          id: "p5-t1",
          title: "Layout-Aware Parsing & Contextual Chunking",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Parse complex PDFs, markdown headers, tables, and AST-split source code while preserving document hierarchy and injecting contextual chunk summaries.",
          skills: ["Layout Parsing", "Contextual Retrieval", "AST Chunking"]
        },
        {
          id: "p5-t2",
          title: "Embeddings, Vector Indexes (HNSW) & Hybrid Search",
          priority: "core",
          category: "systems",
          hours: 12,
          description: "Combine BM25 lexical search with dense embeddings in Postgres (pgvector) or Qdrant using Reciprocal Rank Fusion (RRF) and metadata pre-filtering.",
          skills: ["pgvector", "Qdrant", "BM25 + RRF", "HNSW"]
        },
        {
          id: "p5-t3",
          title: "Cross-Encoder Reranking & Query Transformations",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Boost top-5 precision using cross-encoder / late-interaction rerankers, query decomposition, HyDE, and metadata extraction filters.",
          skills: ["Reranking", "Query Decomposition", "ColBERT / Cross-Encoders"]
        },
        {
          id: "p5-t4",
          title: "Long-Context Caching vs RAG vs Agentic Search",
          priority: "core",
          category: "theory",
          hours: 8,
          description: "Know when to cache an entire repo/corpus in context, when to run hybrid vector search, and when to let an agent iteratively grep and read files.",
          skills: ["Agentic Search", "Long-Context Architecture", "Citation Grounding"]
        },
        {
          id: "p5-t5",
          title: "Retrieval & Grounding Metrics (Recall@K, MRR, Faithfulness)",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Measure retrieval independently from generation using synthetic Q&A pairs, Recall@K, NDCG, and citation faithfulness verification.",
          skills: ["Recall@K", "MRR / NDCG", "Faithfulness Evals"]
        }
      ],
      milestone: {
        id: "m-5",
        title: "Hybrid Citation-Grounded Knowledge Engine",
        deliverable: "A full-stack technical documentation assistant with pgvector/Qdrant hybrid BM25+vector retrieval, reranking, inline source citations, and an automated 50-query Recall@5 benchmark."
      },
      resources: [
        { title: "Anthropic — Contextual Retrieval Guide", type: "Article", url: "https://www.anthropic.com/news/contextual-retrieval" },
        { title: "pgvector Open-Source Vector Similarity Search for Postgres", type: "Open Source", url: "https://github.com/pgvector/pgvector" },
        { title: "Qdrant Vector Search Tutorials & Hybrid Search", type: "Docs", url: "https://qdrant.tech/documentation/" },
        { title: "Information Retrieval & RAG Evaluation Best Practices (Jason Liu)", type: "Blog / Guide", url: "https://jxnl.co/writing/" }
      ]
    },
    {
      id: "phase-6",
      number: "06",
      shortTitle: "AI Agents & MCP",
      title: "AI Agents, Model Context Protocol (MCP) & Orchestration",
      weeks: "Weeks 23–27",
      hours: 55,
      color: "#db61a2",
      dependencies: ["phase-4", "phase-5"],
      summary: "Design reliable, bounded agentic systems that perceive, plan, execute tools via standardized MCP servers, run code in sandboxes, and recover gracefully from failures.",
      why2027: "In 2027, MCP is the universal USB-C standard connecting AI agents to tools and enterprise data, while disciplined state-machine workflows separate reliable products from fragile demos.",
      topics: [
        {
          id: "p6-t1",
          title: "Workflows vs Autonomous Agents Design Patterns",
          priority: "core",
          category: "theory",
          hours: 10,
          description: "Implement prompt chaining, routing, parallel fan-out, evaluator-optimizer loops, and orchestrator-worker patterns—using autonomy only where deterministic graphs cannot fit.",
          skills: ["Prompt Chaining", "Evaluator-Optimizer", "State Machines"]
        },
        {
          id: "p6-t2",
          title: "Model Context Protocol (MCP) Servers, Clients & Auth",
          priority: "core",
          category: "code",
          hours: 12,
          description: "Build custom MCP servers exposing typed tools, resources, and prompts over stdio and Streamable HTTP with OAuth2 and least-privilege scopes.",
          skills: ["MCP SDK", "Streamable HTTP", "OAuth2 Scopes"]
        },
        {
          id: "p6-t3",
          title: "Sandboxed Code Execution & Computer/Browser Use",
          priority: "core",
          category: "systems",
          hours: 11,
          description: "Run untrusted LLM-generated Python/Bash safely inside isolated containers/microVMs and orchestrate headless browser interactions with DOM + screenshot verification.",
          skills: ["Code Sandboxes", "Playwright", "Computer Use"]
        },
        {
          id: "p6-t4",
          title: "Agent State, Context Compaction & Memory Systems",
          priority: "core",
          category: "systems",
          hours: 12,
          description: "Handle long-horizon tasks with durable checkpointing, automatic context compaction/summarization, working scratchpads, and episodic/semantic user memory.",
          skills: ["Context Compaction", "Durable Checkpoints", "Agent Memory"]
        },
        {
          id: "p6-t5",
          title: "Human-in-the-Loop Approvals, Budgets & Loop Breakers",
          priority: "core",
          category: "systems",
          hours: 10,
          description: "Enforce token/dollar step caps, cycle detection, reversible dry-runs, and explicit user confirmation gates for destructive or external actions.",
          skills: ["HITL Gates", "Token Budgets", "Failure Recovery"]
        }
      ],
      milestone: {
        id: "m-6",
        title: "Autonomous Repo Triage & Fix Agent with MCP",
        deliverable: "An agent connected to a custom GitHub/filesystem MCP server and Docker test sandbox that reproduces bug reports, proposes a tested patch, enforces a $0.50 budget cap, and pauses for human approval."
      },
      resources: [
        { title: "Building Effective Agents (Anthropic Engineering)", type: "Engineering Guide", url: "https://www.anthropic.com/engineering/building-effective-agents" },
        { title: "Model Context Protocol (MCP) Specification & SDKs", type: "Official Spec", url: "https://modelcontextprotocol.io/" },
        { title: "PydanticAI — Agent Framework for Production Python", type: "Docs", url: "https://ai.pydantic.dev/" },
        { title: "LangGraph — Durable Stateful Agent Workflows", type: "Docs", url: "https://langchain-ai.github.io/langgraph/" }
      ]
    },
    {
      id: "phase-7",
      number: "07",
      shortTitle: "Evals & Post-Training",
      title: "Eval-Driven Development, Fine-Tuning & Model Distillation",
      weeks: "Weeks 28–32",
      hours: 50,
      color: "#2ea043",
      dependencies: ["phase-3", "phase-6"],
      summary: "Turn subjective 'vibes' into engineering metrics. Build automated eval harnesses first, then distill frontier models into fast, cheap LoRA/GRPO domain specialists when needed.",
      why2027: "Teams that win in 2027 treat their golden evaluation suite and production traces—not prompts—as their primary moat, enabling safe model swaps and 10x cost reductions via distillation.",
      topics: [
        {
          id: "p7-t1",
          title: "Eval-Driven Development (EDD) & Golden Datasets",
          priority: "core",
          category: "code",
          hours: 12,
          description: "Curate 100–500 high-signal test cases from real failure modes. Combine deterministic code/regex/schema assertions with rubric-based grading in CI.",
          skills: ["Golden Datasets", "CI Evals", "Error Taxonomy"]
        },
        {
          id: "p7-t2",
          title: "Calibrated LLM-as-a-Judge & End-to-End Agent Trajectory Evals",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Design binary pass/fail judges calibrated against human labels, eliminate position/verbosity bias, and score multi-step agent tool trajectories.",
          skills: ["LLM-as-a-Judge", "Trajectory Evals", "Human Calibration"]
        },
        {
          id: "p7-t3",
          title: "Synthetic Data Curation & Frontier-to-Small Distillation",
          priority: "core",
          category: "code",
          hours: 10,
          description: "Generate diverse synthetic edge cases, filter via execution/critic verification, and distill frontier reasoning traces into 3B–8B open-weight models.",
          skills: ["Distillation", "Synthetic Data", "Rejection Sampling"]
        },
        {
          id: "p7-t4",
          title: "Parameter-Efficient Fine-Tuning (LoRA / QLoRA)",
          priority: "recommended",
          category: "code",
          hours: 10,
          description: "Fine-tune open-weight models using TRL / Unsloth for strict formatting, domain style, or classification latency—and prove lift over few-shot prompting.",
          skills: ["LoRA / QLoRA", "Unsloth", "Hugging Face TRL"]
        },
        {
          id: "p7-t5",
          title: "Preference & Verifiable-Reward RL (DPO & GRPO)",
          priority: "advanced",
          category: "theory",
          hours: 8,
          description: "Align model outputs with Direct Preference Optimization (DPO) or Group Relative Policy Optimization (GRPO) using unit tests, compilers, or schema validators as verifiable rewards.",
          skills: ["DPO", "GRPO", "Verifiable Rewards"]
        }
      ],
      milestone: {
        id: "m-7",
        title: "Eval Suite + Distilled 4B/8B LoRA Specialist",
        deliverable: "Build a 200-case automated evaluation harness, mine synthetic traces from a frontier model, fine-tune a quantized 4B/8B LoRA model, and publish the accuracy-vs-latency Pareto chart."
      },
      resources: [
        { title: "Hamel Husain — Your AI Product Needs Evals", type: "Field Guide", url: "https://hamel.dev/blog/posts/evals/" },
        { title: "Eugene Yan — Applying LLMs & Evaluation Patterns", type: "Engineering Essays", url: "https://eugeneyan.com/writing/llm-patterns/" },
        { title: "Hugging Face TRL (Transformer Reinforcement Learning)", type: "Docs", url: "https://huggingface.co/docs/trl/index" },
        { title: "Unsloth — Fast LoRA & GRPO Fine-Tuning", type: "Open Source", url: "https://docs.unsloth.ai/" }
      ]
    },
    {
      id: "phase-8",
      number: "08",
      shortTitle: "Production, Security & Capstone",
      title: "Production AI Systems, Security, Observability & Capstone",
      weeks: "Weeks 33–36",
      hours: 45,
      color: "#ff7b72",
      dependencies: ["phase-5", "phase-6", "phase-7"],
      summary: "Deploy high-throughput, secure, observable AI applications to real users with GPU serving optimization, OpenTelemetry traces, prompt-injection defenses, and cost controls.",
      why2027: "Shipping a localhost prototype takes an afternoon. Operating an AI system reliably under adversarial user input, traffic spikes, and strict margin targets is what gets you hired.",
      topics: [
        {
          id: "p8-t1",
          title: "High-Throughput Model Serving (vLLM, SGLang & Batching)",
          priority: "recommended",
          category: "systems",
          hours: 10,
          description: "Deploy open-weight models or multi-LoRA adapters with continuous batching, PagedAttention, speculative decoding, and disaggregated prefill/decode.",
          skills: ["vLLM", "SGLang", "Continuous Batching", "Multi-LoRA"]
        },
        {
          id: "p8-t2",
          title: "LLMOps Observability, Tracing & Cost Attribution",
          priority: "core",
          category: "systems",
          hours: 10,
          description: "Instrument every request with OpenTelemetry spans capturing prompt versions, retrieved chunks, tool latencies, TTFT, tokens/sec, user thumbs-up/down, and per-tenant cost.",
          skills: ["OpenTelemetry", "Distributed Tracing", "TTFT / TPS Metrics"]
        },
        {
          id: "p8-t3",
          title: "AI Security, Prompt Injection Defense & Guardrails",
          priority: "core",
          category: "systems",
          hours: 10,
          description: "Defend against indirect prompt injection from untrusted documents/emails, enforce architectural privilege separation, redact PII, and run automated red-team suites.",
          skills: ["Indirect Prompt Injection", "Privilege Separation", "PII Redaction"]
        },
        {
          id: "p8-t4",
          title: "AI Gateways, Fallbacks, Canary Releases & Shadow Traffic",
          priority: "core",
          category: "systems",
          hours: 7,
          description: "Configure multi-provider failover, semantic/prefix caches, per-user rate budgets, and shadow-test new model releases against live traffic before cutover.",
          skills: ["AI Gateways", "Canary Rollouts", "Shadow Testing"]
        },
        {
          id: "p8-t5",
          title: "2027 Portfolio & Capstone Engineering Showcase",
          priority: "core",
          category: "project",
          hours: 8,
          description: "Package your capstone with an architecture diagram, reproducible public eval suite, live latency/cost telemetry badge, and a clear engineering trade-offs writeup.",
          skills: ["System Design RFC", "Public Benchmarks", "Live Deployment"]
        }
      ],
      milestone: {
        id: "m-8",
        title: "2027 Production AI Engineer Capstone",
        deliverable: "Ship a live, publicly accessible AI product combining hybrid retrieval or MCP agent tools, OpenTelemetry tracing, prompt-injection red-team tests, CI evals, and an engineering postmortem."
      },
      resources: [
        { title: "vLLM Documentation — High-Throughput LLM Serving", type: "Docs", url: "https://docs.vllm.ai/" },
        { title: "OWASP Top 10 for Large Language Model Applications", type: "Security Standard", url: "https://genai.owasp.org/" },
        { title: "Chip Huyen — AI Engineering (Book & Open Notes)", type: "Book / Guide", url: "https://huyenchip.com/books/" },
        { title: "OpenTelemetry GenAI Semantic Conventions", type: "Spec", url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/" }
      ]
    }
  ],

  faq: [
    {
      q: "Do I need a PhD or advanced theoretical math to become an AI Engineer in 2027?",
      a: "No. For 95% of Full-Stack and Applied AI Engineering roles, strong software engineering (async Python, APIs, databases, distributed systems) paired with solid geometric intuition for linear algebra, probability, and Transformer internals matters far more than proving theorems. Phase 02 and Phase 03 focus strictly on the high-leverage math and PyTorch mechanics you actually use."
    },
    {
      q: "Should I skip Deep Learning (Phase 03) and jump straight to LLM APIs?",
      a: "If you need to ship a work prototype next week, you can temporarily jump from Phase 01 to Phase 04. However, circling back to Phase 02–03 is what separates prompt wrappers from senior AI engineers who understand tokenization bugs, KV-cache pricing, embedding spaces, quantization degradation, and LoRA distillation."
    },
    {
      q: "How is my progress saved on this website?",
      a: "All checked topics, completed milestone projects, notes, and study-pace settings are stored locally in your browser's localStorage—no account or server required. You can export your progress as a JSON backup or copy a Markdown progress badge for your GitHub profile anytime."
    },
    {
      q: "What makes a portfolio project stand out to hiring managers in 2027?",
      a: "Avoid generic 'Chat with PDF' clones. Hiring teams look for three signals: (1) solving a specific workflow with real messy data, (2) a reproducible evaluation benchmark proving precision/recall/faithfulness improvements across iterations, and (3) documented cost, latency (TTFT), and failure-mode tradeoffs."
    }
  ]
};
