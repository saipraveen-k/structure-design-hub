# DrugRAG — AI-Powered Drug Repurposing

![Demo](docs/demo.gif)

The web interface for **DrugRAG**, an agentic retrieval-augmented generation (RAG) system that finds new uses for existing drugs. A researcher types a question such as *"Find repurposing candidates for Alzheimer's"*, and the system breaks it into tasks, runs specialised agents in parallel and returns candidates ranked by confidence.

## How it works

```mermaid
flowchart LR
    q([Research query]) --> o["Master Orchestrator<br/>LLM planner"]
    d([Uploaded documents]) --> o
    o --> t1["Literature agent"]
    o --> t2["Clinical-trial agent"]
    o --> t3["Mechanism agent"]
    t1 & t2 & t3 --> r["Aggregation and ranking<br/>by confidence"]
    r --> ui["Results dashboard"]
```

| Stage | What it does |
|---|---|
| **Task decomposition** | Splits a research question into smaller tasks that can run in parallel |
| **Smart execution** | Runs tasks in parallel with automatic retries |
| **Document enrichment** | Adds the user's own uploaded documents as context |
| **RAG architecture** | Adaptive, agentic and hybrid retrieval-augmented generation |
| **Result ranking** | Combines agent outputs and ranks candidates by confidence and evidence |

Example repurposing paths shown in the UI include *Type 2 diabetes → Alzheimer's* and *Malaria → autoimmune disease* (hydroxychloroquine).

## What's in this repo

This repository holds the frontend: the landing page, the architecture and features overview, the query box with suggested searches, document upload and a results dashboard preview.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui · Recharts

## Getting started

```bash
npm install
npm run dev          # http://localhost:8080
npm run build        # production build
```
