# Unique selling propositions

_Each USP is sourced to a business document (verbatim) and mapped to the components that deliver it._

## No shell telemetry

The shell sends no telemetry; the documented exception is the engine’s provider calls, configured in the harness settings.

- **Sources:**
  - `repository/desktop/docs/architecture.md`: "No telemetry; nothing leaves the machine except the engine's own provider calls, which are configured in the harness settings."
- **Delivered by:** _no linked components_

## Native desktop experience

Blazorly Harness runs its engine locally and presents its web UI in a native desktop window, as a desktop counterpart to the browser app.

- **Sources:**
  - `repository/desktop/README.md`: "UI in a native window — a desktop counterpart to `blazorly` in the browser."
  - `repository/desktop/README.md`: "Electron shell that runs the Blazorly Harness engine locally and serves its web UI in a native window — a desktop counterpart to `blazorly` in the browser."
  - `repository/README.md`: "The same engine in a native window — tray, menu bar, `blazorly://` links, and a branded startup screen."
- **Delivered by:**
  - `desktop/src/lib/tray::StatusTray`, matched on name "tray" in StatusTray; path "desktop" in desktop/src/lib/tray; module "electron" in module desktop/src; +8 more

## Share an engine with the browser

When a healthy engine is already running, the desktop app connects to it so the browser session and desktop app share one engine.

- **Sources:**
  - `repository/desktop/README.md`: "**Attach** — if a healthy Blazorly engine already answers on the preferred port (default `5080`, or the last fallback port this shell used), the shell connects to it."
  - `repository/desktop/README.md`: "Your browser session and the app share one engine."
- **Delivered by:**
  - `desktop/src/main::applyAttachAuth`, matched on name "attach" in applyAttachAuth; path "desktop" in desktop/src/main; module "last" in module desktop/src; +3 more

## Zero-configuration local use

By default, the shell attaches to a loopback engine on port 5080 if one is running, or starts and manages its own engine.

- **Sources:**
  - `repository/desktop/README.md`: "**Local (default, zero configuration).** The shell attaches to a loopback engine on `5080` if one is running, otherwise spawns and owns its own."
  - `repository/desktop/README.md`: "Loopback requests bypass the engine's token gate, so nothing needs configuring."
- **Delivered by:** _no linked components_

## Remote access with token handling

The desktop app supports remote engines over SSH or the network; for network access, it verifies the engine and installs the session cookie without putting the token in the URL bar or navigation history.

- **Sources:**
  - `repository/desktop/README.md`: "**Remote over SSH (recommended).** Tunnel first; the gate treats tunnel traffic as local, so the token never leaves the server machine:"
  - `repository/desktop/README.md`: "**Remote over the network.** Start the engine on the host with a pinned token, then hand its startup URL (the one carrying `?token=…`) to the app:"
  - `repository/desktop/README.md`: "The shell verifies the engine with a Bearer probe, installs the `blazorly_auth` session cookie itself (the token never appears in the URL bar or navigation history), and then loads the UI."
- **Delivered by:**
  - `desktop/src/lib/server::probe`, matched on name "blazorly_auth" in the code of desktop/src/lib/server.mjs
  - `desktop/src/main::applyAttachAuth`, matched on name "blazorly_auth" in the code of desktop/src/main.mjs

## Relay Sync

Sign in once to a Blazorly relay server to sync and connect to machines through NAT without port forwarding.

- **Sources:**
  - `repository/mobile/README.md`: "Blazorly Connect (Relay Sync):** Sign in once against your `blazorly relay` server to automatically sync and connect to all your machines through NAT with zero port-forwarding."
- **Delivered by:**
  - `src/Blazorly.Harness/Relay/RelayHost.cs::ConnectedHostTunnel`, matched on name "connect" in ConnectedHostTunnel; path "relay" in src/Blazorly.Harness/Relay/RelayHost.cs; module "forward" in module src/Blazorly.Harness; +3 more

## Remote pairing

Pair by scanning a QR code or using a 6-digit device approval code, including for direct or Tailscale connections.

- **Sources:**
  - `repository/mobile/README.md`: "Direct / Tailscale QR Pairing:** Scan the QR code shown by `blazorly pair`, `blazorly up`, or **Settings → Sharing & Remote**, or pair with a 6-digit device approval code (`blazorly devices approve <code>`)."
- **Delivered by:**
  - `src/Blazorly.Harness/Api/RemoteAndAuthEndpoints.cs::DeviceApprovalPollRequest`, matched on name "approval" in DeviceApprovalPollRequest; name "device" in DeviceApprovalPollRequest; endpoint "devic" in route:/api/remote.devices.approve; +9 more
  - `src/Blazorly.Harness/Api/RemoteAndAuthEndpoints.cs::DeviceApprovalStartRequest`, matched on name "approval" in DeviceApprovalStartRequest; name "device" in DeviceApprovalStartRequest; endpoint "devic" in route:/api/remote.devices.approve; +9 more
  - `src/Blazorly.Harness/Api/RemoteAndAuthEndpoints.cs::CodeRequest`, matched on name "code" in CodeRequest; endpoint "devic" in route:/api/remote.devices.approve; endpoint "tailscale" in route:/api/domain.tailscale; +10 more
  - `src/Blazorly.Harness/Api/RemoteAndAuthEndpoints.cs::RemotePairCreateRequest`, matched on name "pair" in RemotePairCreateRequest; endpoint "devic" in route:/api/remote.devices.approve; endpoint "tailscale" in route:/api/domain.tailscale; +9 more
  - `src/Blazorly.Harness/Services/RemoteAccessStore.cs::PendingDeviceApproval`, matched on name "approval" in PendingDeviceApproval; name "device" in PendingDeviceApproval; module "devic" in module src/Blazorly.Harness; +8 more

## Mobile chats and approvals

Use real-time chat streaming and a prompt composer, with inline cards for tool-permission and question approvals.

- **Sources:**
  - `repository/mobile/README.md`: "Chats & On-the-Go Approvals:** Real-time WebSocket streaming, prompt composer, and inline tool permission & question approval cards."
- **Delivered by:**
  - `src/Blazorly.Harness.App/src/api/useEventStream::buildEventsWebSocketUrl`, matched on name "socket" in buildEventsWebSocketUrl; name "web" in buildEventsWebSocketUrl; path "stream" in src/Blazorly.Harness.App/src/api/useEventStream; +9 more
  - `src/Blazorly.Harness.App/src/components/chat/InteractionPanel::QuestionCard`, matched on name "question" in QuestionCard; name "card" in QuestionCard; path "chat" in src/Blazorly.Harness.App/src/components/chat/InteractionPanel; +10 more
  - `src/Blazorly.Harness.App/src/components/chat/InteractionPanel::ApprovalCard`, matched on name "approval" in ApprovalCard; name "card" in ApprovalCard; path "chat" in src/Blazorly.Harness.App/src/components/chat/InteractionPanel; +9 more
  - `mobile/src/screens/ChatsScreen::ChatsScreen`, matched on named by the model while reading the business documents

## Remote workspace access

Browse remote directories, open workspaces, view and edit workspace files, and inspect unified Git diffs.

- **Sources:**
  - `repository/mobile/README.md`: "**Remote Folders, Files & Git Diffs:** Browse remote directories (`/api/host.browse`) to open workspaces, view & edit workspace files, and inspect unified Git diffs."
- **Delivered by:** _no linked components_

## Remote terminal and project runs

Use a live remote shell with mobile modifier keys and a project command supervisor.

- **Sources:**
  - `repository/mobile/README.md`: "**Interactive PTY Terminal & Project Runs:** Live remote shell with mobile modifier keys (`Ctrl+C`, `Tab`, `Esc`, `Ctrl+D`, `Clear`) plus project command supervisor."
- **Delivered by:** _no linked components_

## Remote updates and service management

Check, install, and restart Blazorly; manage its persistent daemon and update Docker Compose, systemd, custom services, and agent CLIs.

- **Sources:**
  - `repository/mobile/README.md`: "**Remote Updates & Service Manager:** Check, install, and restart remote **Blazorly**, control the persistent `systemd`/`launchd` background daemon, update **Docker Compose / systemd / custom services**, and update agent CLIs (`claude`, `codex`, `gemini`)."
- **Delivered by:**
  - `src/Blazorly.Harness/Services/ServiceDaemonManager.cs::ServiceDaemonManager`, matched on name "manag" in ServiceDaemonManager; name "daemon" in ServiceDaemonManager; name "service" in ServiceDaemonManager; +17 more
  - `src/Blazorly.Harness/Services/AppRestartService.cs::src/Blazorly.Harness/Services/AppRestartService.cs`, matched on name "restart" in src/Blazorly.Harness/Services/AppRestartService.cs; name "servic" in src/Blazorly.Harness/Services/AppRestartService.cs; name "service" in src/Blazorly.Harness/Services/AppRestartService.cs; +17 more
  - `src/Blazorly.Harness/Services/UpdateService.cs::src/Blazorly.Harness/Services/UpdateService.cs`, matched on name "update" in src/Blazorly.Harness/Services/UpdateService.cs; name "servic" in src/Blazorly.Harness/Services/UpdateService.cs; name "service" in src/Blazorly.Harness/Services/UpdateService.cs; +17 more

## Agentic coding in browser or headless mode

Give the harness a task and it can read and write files, run commands, search the web, and orchestrate sub-agents, through a browser UI or headless automation/CI.

- **Sources:**
  - `repository/README.md`: "An agentic coding harness — give it a task and it reads, writes, runs commands, searches the web, and orchestrates sub-agents to get it done. Serves a web UI you use from any browser, or runs headless for automation and CI."
  - `repository/README.md`: "Serves a web UI you use from any browser, or runs headless for automation and CI."
- **Delivered by:**
  - `src/Blazorly.Harness.App/src/pages/HomePage::HomePage`, matched on named by the model while reading the business documents

## Checkable change receipts

Coding tasks can carry an acceptance contract, with evidence captured from tool results and claims tied to evidence that is fresh and passing for the current workspace state.

- **Sources:**
  - `repository/README.md`: "As the turn runs, the harness records evidence from actual tool results (command, exit code, output excerpt, time, workspace seal)."
  - `repository/README.md`: "The agent cites evidence sequence numbers to attest each criterion."
  - `repository/README.md`: "A claim turns green only when its evidence is fresh and passing for the current workspace state — editing the workspace after a test invalidates the proof."
- **Not in the sources:** The quotes do not state that coding tasks carry an acceptance contract.
- **Delivered by:**
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::AcceptanceCriterion`, matched on name "acceptance" in AcceptanceCriterion; name "criterion" in AcceptanceCriterion; path "receipt" in src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs; +15 more
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::AcceptanceContractPayload`, matched on name "acceptance" in AcceptanceContractPayload; name "contract" in AcceptanceContractPayload; path "receipt" in src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs; +15 more
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptContractFactory`, matched on name "contract" in ReceiptContractFactory; name "receipt" in ReceiptContractFactory; module "criterion" in module src/Blazorly.Harness.Core; +15 more
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptEvidenceClassifier`, matched on name "evidence" in ReceiptEvidenceClassifier; name "receipt" in ReceiptEvidenceClassifier; module "criterion" in module src/Blazorly.Harness.Core; +15 more
  - `src/Blazorly.Harness.App/src/components/chat/MessageList::MessageList`, matched on named by the model while reading the business documents

## Verify changes in a clean worktree

Verify clean applies the uncommitted diff to a detached worktree of HEAD and reruns the captured verification commands without using the live workspace as the proving ground.

- **Sources:**
  - `repository/README.md`: "**Verify clean** applies the uncommitted diff (staged, unstaged, and untracked files) to a detached `git worktree` of `HEAD` in a temporary directory and re-runs the captured verification commands there."
  - `repository/README.md`: "It never uses the live workspace as the proving ground."
- **Delivered by:**
  - `src/Blazorly.Harness.Core/Receipts/ReceiptModels.cs::ReceiptCleanVerifyPayload`, matched on name "clean" in ReceiptCleanVerifyPayload; name "verify" in ReceiptCleanVerifyPayload; module "ground" in module src/Blazorly.Harness.Core; +9 more

## Workspace checkpoints and recovery

Content-addressed workspace snapshots can be compared, restored with a safety checkpoint, or used to fork a chat from a completed-turn checkpoint.

- **Sources:**
  - `repository/README.md`: "*Restore workspace* previews exactly which files will be overwritten, deleted, or added and takes a safety checkpoint first."
  - `repository/README.md`: "*Fork chat* starts a new chat from that checkpoint."
- **Not in the sources:** The quotes do not say snapshots are content-addressed or comparable, or that the fork starts from a completed-turn checkpoint.
- **Delivered by:**
  - `src/Blazorly.Harness/Api/CheckpointEndpoints.cs::CheckpointRestoreRequest`, matched on name "restore" in CheckpointRestoreRequest; name "checkpoint" in CheckpointRestoreRequest; endpoint "fork" in route:/api/checkpoint.fork; +9 more
  - `src/Blazorly.Harness/Api/CheckpointEndpoints.cs::CheckpointForkRequest`, matched on name "checkpoint" in CheckpointForkRequest; name "fork" in CheckpointForkRequest; endpoint "restore" in route:/api/checkpoint.restore; +9 more
  - `src/Blazorly.Harness/Api/CheckpointEndpoints.cs::CheckpointCreateRequest`, matched on name "checkpoint" in CheckpointCreateRequest; endpoint "restore" in route:/api/checkpoint.restore; endpoint "fork" in route:/api/checkpoint.fork; +9 more

## Earned, reviewable playbooks

Passing verification commands can become proposed workspace rules, which can be adopted after a fresh gate run and later revoked.

- **Sources:**
  - `repository/README.md`: "**Earned playbooks** — passed checks accumulate as proposed workspace rules."
  - `repository/README.md`: "Nothing is applied on the model's word: *Adopt* runs the command now and only succeeds if it passes."
  - `repository/README.md`: "Adopted playbooks appear in future system context for that workspace and can be revoked."
- **Not in the sources:** The quotes do not require a fresh gate run before adoption.
- **Delivered by:**
  - `src/Blazorly.Harness/Api/PlaybookEndpoints.cs::PlaybookEndpoints`, matched on name "playbook" in PlaybookEndpoints; endpoint "adopt" in route:/api/playbooks.adopt; endpoint "gate" in route:/api/playbooks.gate; +6 more
  - `src/Blazorly.Harness.Core/Playbooks/PlaybookStore.cs::PlaybookGate`, matched on name "gate" in PlaybookGate; name "playbook" in PlaybookGate; module "appli" in module src/Blazorly.Harness.Core; +6 more

## Budgeted missions and a unified Needs-you inbox

Missions can have token, wall-time, and estimated-cost budgets; pending questions, approvals, and paused missions collect in Needs you.

- **Sources:**
  - `repository/README.md`: "The harness stops the next model request at the limit."
  - `repository/README.md`: "**Mission** — objective plus token, wall-time, and (when every used model has a price) cost limits."
  - `repository/README.md`: "Reaching a limit pauses the next request and puts the mission in **Needs you**."
- **Not in the sources:** The quotes make cost limits conditional on every used model having a price and do not say pending questions or approvals collect in Needs you.
- **Delivered by:**
  - `src/Blazorly.Harness.Core/Missions/MissionModels.cs::MissionPausedPayload`, matched on name "paus" in MissionPausedPayload; name "mission" in MissionPausedPayload; path "model" in src/Blazorly.Harness.Core/Missions/MissionModels.cs; +11 more
  - `src/Blazorly.Harness.Core/Portfolio/UsageCostLedger.cs::ModelPrice`, matched on name "price" in ModelPrice; name "model" in ModelPrice; path "cost" in src/Blazorly.Harness.Core/Portfolio/UsageCostLedger.cs; +10 more
  - `src/Blazorly.Harness/Api/MissionEndpoints.cs::MissionSetRequest`, matched on name "mission" in MissionSetRequest; name "request" in MissionSetRequest; endpoint "inbox" in route:/api/inbox.list; +10 more
  - `src/Blazorly.Harness/Services/RemoteAccessStore.cs::PendingDeviceApproval`, matched on name "approval" in PendingDeviceApproval; name "pend" in PendingDeviceApproval; module "price" in module src/Blazorly.Harness; +9 more

## Self-contained terminal client and installer

The terminal client shares the web app's API client and types, and release installs include a compiled sidecar so end users do not need Node.

- **Sources:**
  - `repository/README.md`: "**What you get:** the self-contained `blazorly` launcher plus `blazorly-tui`, its compiled Ink terminal sidecar."
  - `repository/README.md`: "Release installs run a compiled `blazorly-tui` sidecar, so end users do not need Node."
- **Not in the sources:** The quotes do not say the terminal client shares the web app’s API client and types.
- **Delivered by:**
  - `src/Blazorly.Harness.App/tui/lib/http::createInkTuiClient`, matched on name "ink" in createInkTuiClient; name "client" in createInkTuiClient; name "tui" in createInkTuiClient; +16 more
  - `src/Blazorly.Harness.Cli/Tui/TuiCommand.cs::TuiSidecarLaunch`, matched on name "launch" in TuiSidecarLaunch; name "sidecar" in TuiSidecarLaunch; name "tui" in TuiSidecarLaunch; +4 more

## Code intelligence and visual exploration

Built-in code intelligence indexes many programming languages and supports agent-assisted code exploration alongside a visual dependency graph.

- **Sources:**
  - `repository/README.md`: "Built-in multi-language code intelligence powered by a local [CodeGraph](https://github.com/colbymchenry/codegraph) sidecar (MIT license)."
  - `repository/README.md`: "It indexes TypeScript/JavaScript/TSX, Python, PHP, C#, Go, Rust, Java, Kotlin, C/C++, Ruby, Swift and ~20 other languages with tree-sitter + a Rust parsing kernel — functions, classes, calls, inheritance, instantiation, imports and HTTP routes."
  - `repository/README.md`: "`operation: "explore"` is the primary call (symbol/file names or a short question in `query`; returns verbatim current source of relevant symbols plus call paths and blast radius in one call)."
  - `repository/README.md`: "**Visual explorer (`/graph`)** — click **Code graph** in the sidebar footer."
  - `repository/README.md`: "A WebGL 3D scene (with optional 2D view) provides orbit/zoom, animated dependency direction, automatic camera framing, and connection highlighting or isolation."
- **Not in the sources:** The quotes do not explicitly say that code exploration is agent-assisted.
- **Delivered by:**
  - `src/Blazorly.Harness.App/src/components/graph/WebGLGraphCanvas::src/Blazorly.Harness.App/src/components/graph/WebGLGraphCanvas.tsx`, matched on name "web" in src/Blazorly.Harness.App/src/components/graph/WebGLGraphCanvas.tsx; name "graph" in src/Blazorly.Harness.App/src/components/graph/WebGLGraphCanvas.tsx; name "tsx" in src/Blazorly.Harness.App/src/components/graph/WebGLGraphCanvas.tsx; +37 more
  - `src/Blazorly.Harness/Services/CodeGraphDtos.cs::GraphSymbolDetailDto`, matched on name "symbol" in GraphSymbolDetailDto; name "graph" in GraphSymbolDetailDto; module "php" in module src/Blazorly.Harness; +24 more
  - `src/Blazorly.Harness.App/src/components/settings/CapabilitiesSection::CapabilitiesSection`, matched on named by the model while reading the business documents

## External tool integrations

Connect local or remote MCP servers, including support for bearer-token and OAuth authentication.

- **Sources:**
  - `repository/README.md`: "Connect external tools — local servers run as child processes (`npx`, `uvx`, `python3`, …) over stdio, remote servers over Streamable HTTP or SSE."
  - `repository/README.md`: "**Remote auth** — choose **None**, **Bearer token** (saved token, `${ENV_VAR}` reference, or saved credential name), or **OAuth** for browser sign-in (Linear, Sentry, ElevenLabs, etc.)."
- **Delivered by:**
  - `src/Blazorly.Harness.App/src/components/settings/McpSection::McpSection`, matched on named by the model while reading the business documents

## Reusable, shareable skills

Skills can be installed at project or global scope and shared across Blazorly and other agent tools through a common convention.

- **Sources:**
  - `repository/README.md`: "Skills are reusable instruction packs the model loads when your task matches."
  - `repository/README.md`: "Drop a `SKILL.md` folder into any of these — the harness scans **all four** (earlier rows win name collisions, so project skills override global ones):"
  - `repository/README.md`: "`<workspace>/.agents/skills/` | this project only, shared convention"
  - `repository/README.md`: "`~/.agents/skills/` | global, the shared convention other agent tools read — one collection serves them all"
- **Delivered by:** _no linked components_

## Delegated work within a single chat

Blazorly can run sub-agents with their own sessions, providers, and workspaces, while showing worker status in an Agents panel.

- **Sources:**
  - `repository/README.md`: "Blazorly runs sub-agents — each with its own session, provider, and workspace — behind these surfaces:"
  - `repository/README.md`: "**Delegation runs inside one chat.** Sub-agent sessions don't clutter your sidebar."
  - `repository/README.md`: "The **Agents panel** (beside the task list) shows live status per worker — pulsing while running, a checkmark when done, each row links to the child session for full inspection."
- **Delivered by:**
  - `src/Blazorly.Harness.App/src/components/workspace/WorkspaceAgentDialog::WorkspaceAgentDialog`, matched on named by the model while reading the business documents

## Local code-graph indexing with telemetry disabled

Code-graph indexes are stored in the workspace, and Blazorly disables telemetry for the CodeGraph child process.

- **Sources:**
  - `repository/README.md`: "MCP runs direct-mode (`CODEGRAPH_NO_DAEMON=1`, `--no-telemetry`) as a child process owned by Blazorly, so it leaves no detached daemons behind."
  - `repository/README.md`: "**Privacy & repo hygiene** — every child process is forced to `CODEGRAPH_TELEMETRY=0` and `DO_NOT_TRACK=1` (CodeGraph's own default is opt-out)."
  - `repository/README.md`: "Indexes live in `<workspace>/.codegraph/` with CodeGraph's self-contained `.gitignore` (`init -y --local-only`), so `git status` stays clean."
- **Delivered by:**
  - `src/Blazorly.Harness.Tools/CodeGraphMcpClient.cs::CodeGraphMcpResult`, matched on name "CODEGRAPH_NO_DAEMON" in the code of src/Blazorly.Harness.Tools/CodeGraphMcpClient.cs
  - `src/Blazorly.Harness.Tools/CodeGraphSidecarService.cs::LaunchSpec`, matched on name "CODEGRAPH_NO_DAEMON" in the code of src/Blazorly.Harness.Tools/CodeGraphSidecarService.cs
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
