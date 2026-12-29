# Business rules

_Each rule is sourced verbatim, marked verifiable (yes/no), and linked to the components it governs._

### Rule 1

The shell sends no telemetry; the only stated data leaving the machine is the engine’s provider calls configured in harness settings.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/desktop/docs/architecture.md`: "No telemetry; nothing leaves the machine except the engine's own provider calls, which are configured in the harness settings."
- **Components:** _no linked components_

### Rule 2

If the shell starts and manages an engine, it stops that engine when the app quits; a managed engine never outlives the app.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/desktop/README.md`: "**Spawn** — otherwise it launches `blazorly serve --no-open --port <port>` and stops it again when the app quits."
  - `repository/desktop/README.md`: "A managed engine never outlives the app."
- **Components:** _no linked components_

### Rule 3

For a remote network engine, provide its startup URL with the access token; the shell verifies the engine with a Bearer probe and installs the session cookie itself.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/desktop/README.md`: "**Remote over the network.** Start the engine on the host with a pinned token, then hand its startup URL (the one carrying `?token=…`) to the app:"
  - `repository/desktop/README.md`: "The shell verifies the engine with a Bearer probe, installs the `blazorly_auth` session cookie itself (the token never appears in the URL bar or navigation history), and then loads the UI."
- **Components:**
  - `desktop/src/lib/server::probe`, matched on name "blazorly_auth" in the code of desktop/src/lib/server.mjs
  - `desktop/src/main::applyAttachAuth`, matched on name "blazorly_auth" in the code of desktop/src/main.mjs

### Rule 4

Access tokens are redacted from logs and excluded from diagnostics copies.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/desktop/README.md`: "Access tokens are redacted from logs and excluded from diagnostics copies."
- **Components:**
  - `desktop/src/lib/logger::redact`, matched on name "redact" in redact; module "diagnostic" in module desktop/src; module "acces" in module desktop/src; +1 more

### Rule 5

A wrong or missing remote access token produces a specific failure screen rather than a generic hang.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/desktop/README.md`: "A wrong or missing token produces a specific failure screen — "answered but requires its access token" — not a generic hang."
- **Components:** _no linked components_

### Rule 6

Permission presets control agent access: full-access runs tools on the host, workspace-write confines writes to the session folder, and read-only denies mutations.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "🔒 Permission presets** control what the agent can touch:"
  - `repository/README.md`: "`full-access` (default) runs tools directly on your host; `workspace-write` confines writes"
  - `repository/README.md`: "to the session folder; `read-only` denies all mutations. Switch mid-session with"
- **Components:** _no linked components_

### Rule 7

A receipt claim is only proven when its cited evidence is fresh and passing for the current workspace state; editing the workspace after a test invalidates that proof.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "As the turn runs, the harness records evidence from actual tool results (command, exit code, output excerpt, time, workspace seal)."
  - `repository/README.md`: "The agent cites evidence sequence numbers to attest each criterion."
  - `repository/README.md`: "A claim turns green only when its evidence is fresh and passing for the current workspace state — editing the workspace after a test invalidates the proof."
- **Components:**
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptEvidenceClassifier`, matched on name "evidence" in ReceiptEvidenceClassifier; name "receipt" in ReceiptEvidenceClassifier; module "criterion" in module src/Blazorly.Harness.Core; +11 more
  - `src/Blazorly.Harness.App/src/components/chat/MessageList::MessageList`, matched on named by the model while reading the business documents

### Rule 8

Verify clean runs captured verification commands against the uncommitted diff in a detached worktree, not in the live workspace.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "**Verify clean** applies the uncommitted diff (staged, unstaged, and untracked files) to a detached `git worktree` of `HEAD` in a temporary directory and re-runs the captured verification commands there."
  - `repository/README.md`: "It never uses the live workspace as the proving ground."
- **Components:**
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptCleanVerifyPayload`, matched on name "clean" in ReceiptCleanVerifyPayload; name "verify" in ReceiptCleanVerifyPayload; module "ground" in module src/Blazorly.Harness.Core; +9 more
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptCleanVerifyView`, matched on name "clean" in ReceiptCleanVerifyView; name "verify" in ReceiptCleanVerifyView; module "ground" in module src/Blazorly.Harness.Core; +9 more

### Rule 9

A proposed playbook is not applied on the model's word: adoption runs its command and succeeds only if it passes; adopted playbooks are workspace-scoped and revocable.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Nothing is applied on the model's word: *Adopt* runs the command now and only succeeds if it passes."
  - `repository/README.md`: "Adopted playbooks appear in future system context for that workspace and can be revoked."
- **Components:** _no linked components_

### Rule 10

Reaching a mission limit pauses the next model request and puts the mission in Needs you.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "The harness stops the next model request at the limit."
  - `repository/README.md`: "Reaching a limit pauses the next request and puts the mission in **Needs you**."
- **Components:**
  - `src/Blazorly.Harness.Core/Missions/MissionModels.cs::MissionPausedPayload`, matched on name "paus" in MissionPausedPayload; name "mission" in MissionPausedPayload; path "model" in src/Blazorly.Harness.Core/Missions/MissionModels.cs; +3 more

### Rule 11

Saved provider keys take precedence over keys supplied through the provider's environment variable.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Saved keys take precedence over the provider's own environment variable (for example `OPENAI_API_KEY` for OpenAI and `DEEPSEEK_API_KEY` for DeepSeek)."
- **Components:**
  - `src/Blazorly.Harness.App/src/components/settings/ProvidersSection::ProvidersSection`, matched on named by the model while reading the business documents

### Rule 12

An environment key authenticates a route that has been explicitly configured; it does not add a provider automatically.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "An environment key authenticates an explicitly configured route; it does not add a provider automatically."
- **Components:**
  - `src/Blazorly.Harness.App/src/components/settings/ProvidersSection::ProvidersSection`, matched on named by the model while reading the business documents

### Rule 13

MCP server changes apply live without a restart. A project-scoped server with the same name overrides the global server within that project.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Changes apply **live without restarting** Blazorly."
  - `repository/README.md`: "Add servers at **Global** scope (`~/.blazorly/mcp.json`, all workspaces) or **Project** scope (`<workspace>/.blazorly/mcp.json`, that workspace only; a same-named project server overrides the global one inside that project)."
- **Components:**
  - `src/Blazorly.Harness.Kernel/ScopedLayers.cs::NamedEntries`, matched on name "named" in NamedEntries; path "scop" in src/Blazorly.Harness.Kernel/ScopedLayers.cs; module "add" in module src/Blazorly.Harness.Kernel; +4 more
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

### Rule 14

ElevenLabs' hosted MCP accepts OAuth only; an ElevenLabs API key cannot be used as a Bearer token.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "ElevenLabs' hosted MCP accepts only OAuth — an ElevenLabs API key does not work as a Bearer token."
- **Components:**
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

### Rule 15

Background MCP reconnects do not open a browser or create sign-in cards; only an explicit Sign in action starts an OAuth flow.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Background reconnects never open a browser or create extra sign-in cards — only **Sign in** starts a flow."
- **Components:**
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

### Rule 16

In read-only permission mode, non-read-only MCP tools require confirmation; plan mode blocks them until the plan is approved. A server can also be configured to ask for approval on every tool call.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "`readOnlyHint` marks tools safe for parallel execution; in `read-only` permission mode, non-read-only MCP tools ask for confirmation, and plan mode blocks non-read-only MCP tools until the plan is approved."
  - `repository/README.md`: "Set a server's **Tool approval** to *Always ask* to confirm every call."
- **Components:**
  - `src/Blazorly.Harness.Core/Mcp/McpServerConfig.cs::McpApprovalMode`, matched on name "approval" in McpApprovalMode; name "mode" in McpApprovalMode; module "ask" in module src/Blazorly.Harness.Core; +6 more
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

### Rule 17

MCP tools can be filtered per workspace or through Settings → Capabilities.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Tools can still be filtered per workspace or in **Settings → Capabilities**."
- **Components:**
  - `src/Blazorly.Harness/Api/SettingsEndpoints.cs::CapabilitiesUpdate`, matched on name "capabiliti" in CapabilitiesUpdate; path "setting" in src/Blazorly.Harness/Api/SettingsEndpoints.cs; module "mcp" in module src/Blazorly.Harness; +1 more
  - `src/Blazorly.Harness.App/src/components/settings/CapabilitiesSection::CapabilitiesSection`, matched on named by the model while reading the business documents
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

### Rule 18

When explicit SkillRoots overrides are configured, workspace skill roots are disabled.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Explicit `SkillRoots` overrides (such as `--isolated-skills` in evals) disable workspace skill roots."
- **Components:**
  - `tests/Blazorly.Harness.Tests/SkillRootTests.cs::SkillRootTests`, matched on name "root" in SkillRootTests; name "skill" in SkillRootTests; module "disabl" in module tests/Blazorly.Harness.Tests; +8 more

### Rule 19

Delegated children do not receive interactive-only tools, and delegation is reserved for genuinely large or parallelizable work rather than quick lookups or single-file edits.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "Interactive-only tools (`ask_user_question`, `exit_plan_mode`) are hidden from delegated children so they never hang waiting for you."
  - `repository/README.md`: "The system prompt reserves delegation for genuinely large or parallelizable work — a file edit or quick lookup stays inline with the lead."
- **Components:**
  - `src/Blazorly.Harness.App/src/components/workspace/WorkspaceAgentDialog::WorkspaceAgentDialog`, matched on named by the model while reading the business documents

### Rule 20

The workspace folder must be writable for CodeGraph.

- **Verifiable:** ✅ yes
- **Sources:**
  - `repository/README.md`: "The workspace folder must be writable."
- **Not in the sources:** The quote does not say that the workspace folder must be writable specifically for CodeGraph.
- **Components:**
  - `src/Blazorly.Harness.App/src/components/settings/CapabilitiesSection::CapabilitiesSection`, matched on named by the model while reading the business documents

## Coverage

- **Statements linked to code:** 33 of 43 · rule: 15/20 · usp: 18/23
- **Artifacts reached from the business:** 47 of 2028 linkable artifacts in the scan
- **How the links were made:** candidates from names, paths, routes and endpoints in your own code, confirmed by the model.

### Reach by area

- Blazorly.Harness.App: 10 of 478
- Blazorly.Harness.Core: 10 of 339
- Blazorly.Harness: 16 of 312
- Tests: 1 of 311
- Blazorly.Harness.Tools: 2 of 218
- Blazorly.Harness.Cli: 1 of 80
- Blazorly.Harness.Llm: 0 of 67
- Desktop: 4 of 66
- Website: 0 of 41
- Blazorly.Harness.Kernel: 1 of 28
- Mobile: 0 of 24
- Scripts: 0 of 15
- Blazorly.Harness.Persistence: 0 of 10
- Blazorly.Harness.Sdk: 0 of 7
- Blazorly.Harness.Script Runner: 0 of 5
- Settings Page: 0 of 5
- Chats Screen: 1 of 3
- Code Graph Page: 0 of 3
- Code Page: 0 of 2
- Files And Git Screen: 0 of 2
- Home Page: 1 of 2
- Inbox Page: 0 of 2
- Machines Screen: 0 of 2
- Services Screen: 0 of 2
- Session Page: 0 of 2
- Terminal Screen: 0 of 2

### Linked to nothing (10)

- **usp** No shell telemetry: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Zero-configuration local use: 3 candidate(s) were offered and the model confirmed none of them.
- **usp** Remote workspace access: 1 candidate(s) were offered and the model confirmed none of them.
- **usp** Remote terminal and project runs: The only words that matched a name, path or route are too short to mean one thing (key, live, tab), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **usp** Reusable, shareable skills: 8 candidate(s) were offered and the model confirmed none of them.
- **rule** The shell sends no telemetry; the only stated data leaving the machine is the engine’s provider calls configured in harness settings.: 1 candidate(s) were offered and the model confirmed none of them.
- **rule** If the shell starts and manages an engine, it stops that engine when the app quits; a managed engine never outlives the app.: The only words that matched a name, path or route are too short to mean one thing (open, port, stop), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A wrong or missing remote access token produces a specific failure screen rather than a generic hang.: The only words that matched a name, path or route are too short to mean one thing (hang, scre), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** Permission presets control agent access: full-access runs tools on the host, workspace-write confines writes to the session folder, and read-only denies mutations.: The only words that matched a name, path or route are too short to mean one thing (fold, host, read, writ), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.
- **rule** A proposed playbook is not applied on the model's word: adoption runs its command and succeeds only if it passes; adopted playbooks are workspace-scoped and revocable.: The only words that matched a name, path or route are too short to mean one thing (scop, word), and a three- or four-letter stem matches by accident across two languages. Something longer has to match the same artifact.

## Gaps

- ⚠️ USP "Model portfolio and cost per verified change" was dropped: no grounded source.
- ⚠️ Rule "Unpriced model usage is reported as unknown, never as $0.…" was dropped: no grounded source.
