# Generative AI Playground — Interactive Academic Learning & SP Edition

[![Open Live Demo](https://img.shields.io/badge/Open%20Live%20Demo-GitHub%20Pages-0284c7?style=for-the-badge)](https://<your-github-username>.github.io/<your-repo-name>/)
![Offline Static App](https://img.shields.io/badge/Runtime-100%25%20Client--Side-10b981?style=for-the-badge)
![Zero API Keys](https://img.shields.io/badge/Backend-None%20Required-6366f1?style=for-the-badge)

An interactive, student-friendly academic web application built with **React 18 + TypeScript + Vite + Tailwind CSS + Zustand + KaTeX + Chart.js** that teaches Generative AI and Special Purpose (SP) topics from fundamentals to advanced architectures—with **zero backend**, **zero API keys**, and **zero runtime network requests**.

---

## Core Educational Features

1. **Generative AI Fundamentals** — AI vs ML vs DL vs Generative AI, Generative vs Discriminative models, Foundation Models, LLMs, Multimodal models, training loops, inference, and ethics.
2. **Types of Generative AI** — Text, Image, Audio, Video, Code, and Multimodal generation with What/Why/How/Where explanations, input/output examples, diagrams, and tools.
3. **Models & Architectures** — GANs (DCGAN, cGAN, CycleGAN, StyleGAN), VAEs, Transformers (Self-Attention, GPT, BERT, T5), Diffusion & Stable Diffusion, Autoregressive Models, Normalizing Flows, Energy-Based Models, and State Space Models (Mamba).
4. **24 Methods & Techniques** — Prompt Engineering, Zero/One/Few-Shot, Chain-of-Thought, RAG, Fine-Tuning, PEFT, LoRA, Instruction Tuning, RLHF, DPO, Embeddings, Vector & Semantic Search, Context Window, Tokenization, Temperature, Top-K, Top-P, Beam Search, Quantization, Distillation, and Agentic Tool Calling.
5. **Tools & Platforms Reference** — Clearly separates **Models**, **Applications**, **Frameworks**, and **Platforms** across text, image, video, audio, and local/developer ecosystems.
6. **20 Special Purpose (SP) Topics** — Healthcare, Education, Finance, Scientific Research, Legal, Agriculture, Cybersecurity, Enterprise AI, Local LLMs, AI Agents, Multi-Agent Systems, RAG Apps, GraphRAG, Responsible AI, Hallucinations, Explainability, Privacy, IP/Copyright, and Bias/Fairness.
7. **Interactive Visual Learning Lab** — Step-by-step Play/Pause/Back/Next/Reset/Speed controls across **GAN**, **VAE**, **Transformer**, **Diffusion**, **RAG**, **Prompt Engineering**, plus a live **Temperature / Top-K / Top-P Decoding Lab**.
8. **13 Worked Mathematical Explanations** — Rendered with KaTeX alongside variable definitions and step-by-step numerical examples.
9. **9 Side-by-Side Comparison Tables, Glossary & FAQs** — Projector-friendly Light/Dark mode and scalable classroom typography.

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run unit tests (Vitest + Testing Library)
npm test

# 4. Build static production bundle (outputs to dist/)
npm run build

# 5. Preview built static bundle locally
npm run preview
```

---

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`, which automatically runs `npm ci`, `npm test`, `npm run build` (setting `VITE_BASE_PATH=/${{ github.event.repository.name }}/`), and deploys `./dist` to GitHub Pages on every push to `main`.

To enable it on GitHub:
1. Push this repository to GitHub on the `main` branch.
2. Open **Settings -> Pages** and set **Source** to **GitHub Actions**.
3. Update the `Open Live Demo` badge URL at the top of this README with your GitHub username and repository name.
