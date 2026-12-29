# Guidelines

Conventions backed by **≥2** real, verbatim code examples. Anything with fewer is omitted below.

## Keep desktop IPC behind the preload bridge and validate that incoming IPC events come from trusted renderer senders.

- `desktop/src/lib/ipc.mjs`:

  ```
  const isTrustedSender = (event) => {
  ```

- `desktop/src/preload.cjs`:

  ```
  const { contextBridge, ipcRenderer } = require('electron');
  ```

- `desktop/src/preload.cjs`:

  ```
  const listener = (_event, status) => callback(status);
  ```

## Represent distinct server readiness and probe budgets with named timeout constants rather than embedding timing values in control flow.

- `desktop/src/lib/server.mjs`:

  ```
  const READY_TIMEOUT_MS = 90_000;
  ```

- `desktop/src/lib/server.mjs`:

  ```
  const PROBE_TIMEOUT_MS = 1_500;
  ```

## Constrain mobile tab identifiers with a shared key type and use those keys consistently in tab metadata.

- `mobile/App.tsx`:

  ```
  type TabKey = 'chats' | 'files' | 'terminal' | 'services' | 'machines';
  ```

- `mobile/App.tsx`:

  ```
  const TABS: { key: TabKey; label: string }[] = [
  ```

## Keep deep-link buffering encapsulated in a queue abstraction and explicitly drain queued items when delivering pending links.

- `desktop/src/lib/deep-links.mjs`:

  ```
  export class DeepLinkQueue {
  ```

- `desktop/src/lib/deep-links.mjs`:

  ```
  const pending = [...this.#urls.splice(0), ...this.#files.splice(0)];
  ```

## Centralize sensitive-value redaction patterns and apply the redaction helper to text before it reaches logs.

- `desktop/src/lib/logger.mjs`:

  ```
  const REDACTIONS = [
  ```

- `desktop/src/lib/logger.mjs`:

  ```
  export function redact(text) {
  ```

## Centralize the persisted desktop configuration filename and load configuration through a dedicated helper.

- `desktop/src/lib/config.mjs`:

  ```
  const FILE = 'desktop-config.json';
  ```

- `desktop/src/lib/config.mjs`:

  ```
  export function loadDesktopConfig(dir, logger) {
  ```
