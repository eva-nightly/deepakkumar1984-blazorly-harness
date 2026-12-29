# Architecture

Blazorly Harness is organized around a .NET agent engine, with a kernel and provider-neutral LLM runtime beneath core orchestration and tools. The host exposes HTTP APIs and relay capabilities; web, mobile, desktop, CLI/TUI, and SDK clients connect through those interfaces. Persistence supplies durable session storage, tests cover the system, and a separate static website and mockup pipeline supports documentation and marketing.

## Modules

| module | summary | AI |
| --- | --- | --- |
| `desktop/assets` | Static startup and engine-failure views for the Electron shell. | — |
| `desktop/src` | Electron lifecycle host that launches or attaches to the engine and exposes a sandboxed desktop bridge. | — |
| `mobile` | Expo application shell and navigation for mobile Harness screens. | — |
| `mobile/src` | Mobile API, state, pairing, chat, workspace, terminal, and service-management client. | [AI] |
| `scripts` | Deterministic OpenAI-compatible mock server for scripted evaluation flows. | [AI] |
| `src/Blazorly.Harness` | ASP.NET Core host and coordination layer for APIs, remote access, workspace services, and application lifecycle. | [AI] |
| `src/Blazorly.Harness.App` | React web workbench and Ink terminal UI, sharing API contracts and client functionality. | [AI] |
| `src/Blazorly.Harness.Cli` | Command-line entry points and orchestration for headless runs, evaluation, automation protocols, and TUI launch. | [AI] |
| `src/Blazorly.Harness.Core` | Agent, session, prompt, tool-runtime, budget, receipt, and other core domain orchestration. | [AI] |
| `src/Blazorly.Harness.Kernel` | Foundational scoped service context, event bus, plugin composition, and layered registration primitives. | — |
| `src/Blazorly.Harness.Llm` | Provider-neutral streaming runtime, wire adapters, model discovery, and token estimation. | [AI] |
| `src/Blazorly.Harness.Persistence` | SQLite and JSONL session persistence implementations and migration utilities. | — |
| `src/Blazorly.Harness.ScriptRunner` | Isolated child-process execution and tool-call proxy for C# scripts. | — |
| `src/Blazorly.Harness.Sdk` | Programmatic client for driving sessions through the CLI JSON-RPC stdio server. | [AI] |
| `src/Blazorly.Harness.Tools` | Built-in agent tools, plugins, sandboxing, terminal, delegation, and workflow capabilities. | [AI] |
| `tests/Blazorly.Harness.Tests` | Unit, integration, contract, and benchmark coverage across engine, clients, and host workflows. | [AI] |
| `website` | Static site build entry point for Blazorly marketing and documentation pages. | — |
| `website/content` | Static documentation and marketing page content. | [AI] |
| `website/mockups` | Static interface mockups and demo visuals for product pages. | [AI] |
| `website/scripts` | Playwright-based screenshot and demo-video capture utilities. | — |
| `website/src` | Cloudflare Worker serving static assets with security, robots, and caching headers. | — |
| `website/static` | Browser-side navigation, copy, receipt, install-tab, and release-download interactions. | — |
| `website/templates` | Shared HTML layout template for generated website pages. | — |

## Module dependencies

```mermaid
graph LR
  m1["desktop/src"] --> m0["desktop/assets"]
  m1["desktop/src"] --> m6["src/Blazorly.Harness.App"]
  m1["desktop/src"] --> m5["src/Blazorly.Harness"]
  m2["mobile"] --> m3["mobile/src"]
  m3["mobile/src"] --> m5["src/Blazorly.Harness"]
  m6["src/Blazorly.Harness.App"] --> m5["src/Blazorly.Harness"]
  m6["src/Blazorly.Harness.App"] --> m1["desktop/src"]
  m5["src/Blazorly.Harness"] --> m8["src/Blazorly.Harness.Core"]
  m5["src/Blazorly.Harness"] --> m9["src/Blazorly.Harness.Kernel"]
  m5["src/Blazorly.Harness"] --> m10["src/Blazorly.Harness.Llm"]
  m5["src/Blazorly.Harness"] --> m11["src/Blazorly.Harness.Persistence"]
  m5["src/Blazorly.Harness"] --> m14["src/Blazorly.Harness.Tools"]
  m8["src/Blazorly.Harness.Core"] --> m9["src/Blazorly.Harness.Kernel"]
  m8["src/Blazorly.Harness.Core"] --> m10["src/Blazorly.Harness.Llm"]
  m11["src/Blazorly.Harness.Persistence"] --> m8["src/Blazorly.Harness.Core"]
  m14["src/Blazorly.Harness.Tools"] --> m8["src/Blazorly.Harness.Core"]
  m14["src/Blazorly.Harness.Tools"] --> m9["src/Blazorly.Harness.Kernel"]
  m14["src/Blazorly.Harness.Tools"] --> m10["src/Blazorly.Harness.Llm"]
  m14["src/Blazorly.Harness.Tools"] --> m12["src/Blazorly.Harness.ScriptRunner"]
  m7["src/Blazorly.Harness.Cli"] --> m8["src/Blazorly.Harness.Core"]
  m7["src/Blazorly.Harness.Cli"] --> m10["src/Blazorly.Harness.Llm"]
  m7["src/Blazorly.Harness.Cli"] --> m14["src/Blazorly.Harness.Tools"]
  m13["src/Blazorly.Harness.Sdk"] --> m7["src/Blazorly.Harness.Cli"]
  m15["tests/Blazorly.Harness.Tests"] --> m5["src/Blazorly.Harness"]
  m15["tests/Blazorly.Harness.Tests"] --> m8["src/Blazorly.Harness.Core"]
  m15["tests/Blazorly.Harness.Tests"] --> m10["src/Blazorly.Harness.Llm"]
  m15["tests/Blazorly.Harness.Tests"] --> m14["src/Blazorly.Harness.Tools"]
  m16["website"] --> m17["website/content"]
  m16["website"] --> m22["website/templates"]
  m16["website"] --> m21["website/static"]
  m20["website/src"] --> m21["website/static"]
  m19["website/scripts"] --> m18["website/mockups"]
```

_`[AI]` marks modules with AI/LLM touchpoints (prompt files, model API calls, agent logic)._
