# Local Setup Runbook: Wary Engine (`v1.0.0-alpha.58` / `1.0.0a58`)

This runbook is for **local desktop and CLI AI agents** with direct terminal and filesystem access on Windows, macOS, or Linux.

**Scope:**
- This runbook requires local terminal and filesystem access on Windows, macOS, or Linux. If you are in a web browser tab or phone app without local terminal access, use the two-step desktop app guide at `https://waryengine.com/install/` instead.
- If you have local terminal and file access, start directly at Steps 1 and 2 (or [Already installed? Upgrade in place](#already-installed-upgrade-in-place) if Wary is already present) rather than handing the user commands to type manually.
- Asking you to install Wary Engine authorizes standard local setup steps (creating the virtual environment, installing the wheel, running offline checks, initializing state and skills, fetching required local runtimes under `<WARY_ROOT>/vendor/`, enabling autostart, and connecting detected clients). Do not double-confirm basic actions. Pause only for user choices or corporate/governance blockers (confidential screening rules, whether any text leaves the computer or incurs API spend, installing a separate desktop AI app if none is present, or IT/admin restrictions), and never ask the user to paste passwords or API keys into chat.

## 0. Infer the local environment first

Infer everything you can from the current session and machine without asking redundant questions (OS, current AI client, installed harnesses, Python/Java/Neo4j, and GPU hardware). Assume this computer is the user's Wary home unless they say otherwise, and run the install steps for them rather than handing out terminal commands.

1. **Inside a supported desktop client or IDE:**
   - **Check for an existing Wary install first:** check whether `<WARY_ROOT>/.venv` already exists (`%LOCALAPPDATA%\Wary\.venv` on Windows, `~/Library/Application Support/Wary/.venv` on macOS, `~/.local/share/wary/.venv` on Linux) and run `"<WARY_VENV_BIN>/wary" --version`. If Wary is already installed, **branch straight to [Already installed? Upgrade in place](#already-installed-upgrade-in-place)** and skip the fresh-install steps below.
   - Infer your current host client at the start (and confirm all detected clients when `wary setup --status --json` runs in Step 2):
     - **Full live turn-time recall hooks + read-only MCP + skills:** Claude Code (`claude`), Codex (`codex`), Antigravity (`antigravity`), Gemini CLI (`gemini-cli`).
     - **Read-only MCP + skills (no automatic prompt hook yet):** Claude Desktop (`claude-desktop`), Cursor (`cursor`), Windsurf (`windsurf`), VS Code Copilot (`copilot`).
   - If the user is in an MCP-only client, note briefly that MCP recall works today and offer to connect or install a hook-capable client (`claude`, `codex`, `antigravity`, or `gemini-cli`) if they want automatic turn-time recall.
2. **Missing prerequisites (`Python 3.11+`, `Java 21`, `Neo4j 5.26 LTS`) or no supported client detected:**
   - Do not dump a manual download list on a non-technical user. Fetch and set up required local runtimes (`Python 3.11+`, `Java 21`, `Neo4j 5.26 LTS`) directly when permitted (falling back to portable archives under `<WARY_ROOT>/vendor/` when corporate/admin rules block `winget` or system installers).
   - If no supported desktop AI app is present (or if corporate/IT policy restricts software downloads), ask which supported desktop app they prefer and confirm before downloading or installing it via official vendor installers, `winget` (Windows), or `brew` (macOS). Never run unverified third-party install scripts.

## Already installed? Upgrade in place

If `<WARY_ROOT>/.venv` already exists and `"<WARY_VENV_BIN>/wary" --version` reports an earlier Wary build, **upgrade in place in this exact order** (do **not** run the fresh-install setup steps below):

1. **Stop `wary serve` before running `pip`:**
   - **Windows:** run `Stop-ScheduledTask -TaskName "Wary Services"` (if autostart is enabled) **and** stop any remaining `wary.exe` / `wary serve` process before calling `pip` (builds before `alpha.56` leave the reader running after `Stop-ScheduledTask`, holding a file lock on `.venv\Scripts\wary.exe` that causes `WinError 32` and partial `~ary*` leftovers in `site-packages`).
   - **macOS:** `launchctl bootout "gui/$(id -u)/dev.wary.services"` (or stop any manually started `wary serve`).
   - **Linux:** `systemctl --user stop wary-services.service` (or stop any manually started `wary serve`).
2. **Upgrade the wheel inside the existing `.venv`:**
   - If upgrading from `alpha.47` or earlier (`wary` -> `wary-engine` rename), run `"<WARY_VENV_PYTHON>" -m pip uninstall -y wary` first (if both were installed together, uninstall both `wary` and `wary-engine` first).
   - Run `"<WARY_VENV_PYTHON>" -m pip --disable-pip-version-check install --upgrade "wary-engine[local]==1.0.0a58"` (on Linux add `,keychain` if used). If a prior interrupted upgrade left `~ary*` directories in `site-packages`, remove them and run `pip install --force-reinstall --no-deps "wary-engine==1.0.0a58"`.
   - Confirm `"<WARY_VENV_BIN>/wary" --version` prints `wary 1.0.0a58`.
3. **Refresh skills and client bindings:**
   - Run `"<WARY_VENV_BIN>/wary" setup --install-skills` (pass `--client all` on multi-client machines).
   - Run `"<WARY_VENV_BIN>/wary" connect --register-hook` (pass `--client all` on multi-client machines; Antigravity: `"<WARY_VENV_BIN>/wary" connect --client antigravity`). Check for any config warning printed by `wary setup` or `wary connect` (for example replacing obsolete `gpt-5.4-mini` on `codex-seat` with `codex-default` in `config/wary.yaml`).
4. **Restart services:**
   - **Windows:** run `"<WARY_VENV_BIN>/wary" database autostart` (refreshes the launcher) and `Start-ScheduledTask -TaskName "Wary Services"` (or start `wary serve` directly if using external Neo4j).
   - **macOS / Linux:** run `"<WARY_VENV_BIN>/wary" database autostart` (or restart `wary serve` directly if using external Neo4j).
   - Verify `http://127.0.0.1:18090/health` reports `healthy`.
5. **Skip fresh-install steps:** Do **not** re-run `wary database init-embeddings`, confidential screening setup, or `wary database start --home` on an existing installation. Your graph, `<WARY_ROOT>/data/screen.txt`, `config/wary.yaml`, and hook `settings.json` stay untouched.

## 1. Install into a dedicated virtual environment

Create a dedicated per-user virtual environment under `<WARY_ROOT>` (never inside `Downloads` or an extracted ZIP folder):
- **Windows:** `%LOCALAPPDATA%\Wary\.venv`
- **macOS:** `~/Library/Application Support/Wary/.venv`
- **Linux:** `~/.local/share/wary/.venv`

Install the pinned prebuilt wheel from PyPI (requires Python 3.11+; Windows Credential Manager and macOS Keychain work natively out of the box, and on Linux add `,keychain` inside brackets for `keyring` OS keychain storage). Installing from a release clone with `pip install ".[local]"` also stages the bundled kit docs, PDFs, and skills into `wary._kit` via `setup.py`.

**macOS:**
```sh
WARY_ROOT="$HOME/Library/Application Support/Wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.0a58"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Linux:**
```sh
WARY_ROOT="${XDG_DATA_HOME:-$HOME/.local/share}/wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local,keychain]==1.0.0a58"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Windows (PowerShell):**
```powershell
$WaryRoot = "$env:LOCALAPPDATA\Wary"
py -3 -m venv "$WaryRoot\.venv"
& "$WaryRoot\.venv\Scripts\python.exe" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.0a58"
& "$WaryRoot\.venv\Scripts\wary.exe" --version
```

Confirm `wary --version` prints `wary 1.0.0a58`.

## 2. Try the offline example and inspect the host

```sh
"<WARY_VENV_BIN>/wary" example
"<WARY_VENV_BIN>/wary" setup --status --json
```

`wary example` runs offline with zero database or API keys. `wary setup --status --json` reports OS, Python, GPU hardware, local LLM and embedding endpoint availability, Neo4j discovery, detected coding harnesses (`claude`, `codex`, `antigravity`, `copilot`, `cursor`, `gemini-cli`, `windsurf`), seat sign-in status, and device-aware `recommended_routes`.

## 3. Initialize state and install skills

```sh
"<WARY_VENV_BIN>/wary" setup --init --install-skills
```

- Pass `--client all` if multiple harnesses are installed (or `--client <name>` to target one). `--install-skills` creates and populates `~/.agents/skills/` (used directly by Copilot, Cursor, and Gemini CLI) and links native skill directories where required (`~/.codex/skills/`, Antigravity `~/.gemini/config/skills/` unless already linked to `~/.agents/skills/`, `~/.codeium/windsurf/skills/`, and non-plugin `~/.claude/skills/`).
- If your agent runs inside a restricted sandbox that blocks writing to user `PATH` (for example Windows `HKCU\Environment\Path`), `wary setup --init` exits `1` with a clear `stderr` error after writing state and skills. Either re-run `--init` outside the sandbox / in the user's own terminal, or pass `--no-path` and keep calling `"<WARY_VENV_BIN>/wary"` directly.
- Once initialized, **continue from the installed canonical agent guide at `<WARY_ROOT>/kit/AGENTS.md`** (and `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md` / `OPERATOR.md`) for full operation details.

## 4. Prerequisites and human-only gates

Before admitting any conversation or starting the graph:
1. **Neo4j Community 5.26 LTS + Java 21:**
   - **Managed local archive (recommended):**
     - **macOS:** install Java 21 (`brew install openjdk@21`) and extract the **Neo4j Community 5.26 LTS** tarball from [Neo4j Deployment Center](https://neo4j.com/deployment-center/) into `~/Library/Application Support/Wary/vendor/neo4j` (do **not** use unversioned `brew install neo4j`, which installs 2025/2026+ CalVer rather than 5.26 LTS).
     - **Windows:** install Java 21 (corporate/no-admin portable ZIP: download Adoptium Temurin 21 ZIP from `https://adoptium.net/temurin/releases/?version=21` and extract into `%LOCALAPPDATA%\Wary\vendor\jdk`, which `wary database start` and `autostart` auto-detect without `winget`, admin rights, or system `PATH` edits, or pass `--java-home PATH`; if `winget` is permitted, `winget install EclipseAdoptium.Temurin.21.JDK` also works) and extract Neo4j Community 5.26 LTS ZIP into `%LOCALAPPDATA%\Wary\vendor\neo4j`.
     - **Linux:** install Java 21 (system Temurin 21 / `openjdk-21-jdk`, or portable Temurin 21 extracted into `~/.local/share/wary/vendor/jdk`) and extract Neo4j Community 5.26 LTS tarball into `~/.local/share/wary/vendor/neo4j`.
     - Start loopback-only Neo4j on Bolt `:19187` with `wary database start --home "<NEO4J_HOME>"` (auto-generates a strong random password straight into Windows Credential Manager, macOS Keychain, or Linux OS Keychain when installed with `[local,keychain]` as the recommended default; falls back to `0600` `.env` only when no OS keyring is available).
   - **External Neo4j Desktop, loopback Docker (`neo4j:5.26`), custom password, or provider API keys:** do not run `wary database start --home` for an external database; instead store non-secret `NEO4J_URI`, `NEO4J_DATABASE`, and `NEO4J_USER` in `<WARY_ROOT>/.env` and launch `wary setup --secrets --window --key NEO4J_PASSWORD` (or `--key OPENAI_API_KEY`, etc.) so a dedicated local terminal window pops up for one-shot paste/entry straight into the OS credential vault (never `.env` or chat), as documented in `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md#create-the-disposable-neo4j-target`.
2. **Confidential screening (agent-led in chat, no surprise terminal):**
   - Give concrete examples of what belongs in `<WARY_ROOT>/data/screen.txt` (client/project names, matter/ticket code formats like `MATTER-1234`, internal domains, or "none" for personal installs), convert the user's plain-English input into validated `name:` / `pattern:` regex rules, and show the full proposed block back with plain-English explainers (what each rule matches and avoids) before locking it into `<WARY_ROOT>/data/screen.txt` (or writing `policy: no-confidential-rules` for personal installs). Note once that strict NDA literal names can stay out of cloud chat (build regexes from a fake format example like `XX12345` and let them paste private `name:` lines directly into `<WARY_ROOT>/data/screen.txt` or optional `wary setup --screen`). Wary fails closed until this is set.
3. **Embeddings and model route:**
   - On no-GPU laptops, Apple Silicon Macs without a local LLM API, or GPU machines running a chat-only local server without a dedicated embedding server on `:18081`, run `wary setup --download-cpu-onnx` (~228 MB for in-process Nomic + MiniLM ONNX); pause first only on a metered connection or restricted corporate network. On no-GPU machines this pairs with the user's signed-in Claude Code (`claude-seat`) or Codex (`codex-seat`) account at `$0` extra API spend (if your CLI harness is installed but signed out, sign in first via `codex login` or `claude`).
   - On GPU machines running a local OpenAI-compatible server (`llama-server` `:18082`, Ollama `:11434`, or LM Studio `:1234`), configure `WARY_LOCAL_LLM_URL` and `WARY_LOCAL_LLM_MODEL` for fully local chat inference, and either use `--download-cpu-onnx` or run a loopback embedding endpoint (`:18081` or `WARY_LOCAL_EMBEDDING_URL`).
   - **Initialize the empty local database's embedding space (required before `wary serve` on a fresh local-profile database):** run `wary database init-embeddings` (verifies the database is empty, builds Graphiti indexes, waits for indexes to come online, and writes `embedding-profile.json` while keeping `wary serve` read-only; refuses any populated unregistered or incompatible database; skip this on `--profile api` OpenAI databases).
4. **Start services with autostart, connect MCP/hook, and enable nightly capture:**
   - **Managed local Neo4j (default):** run `wary database autostart` (pause only if corporate/IT policy restricts logon tasks) so loopback Neo4j (`:19187`) and the read-only MCP reader (`:18090`, using `graphiti.group_id` from `<WARY_ROOT>/config/wary.yaml`, default `wary-memory`) start automatically at sign-in and survive reboots (without autostart, recall stops after every reboot). On Windows, registering the logon task takes effect at next sign-in, so also start `wary serve --config "<WARY_ROOT>/config/wary.yaml" --transport http --host 127.0.0.1 --port 18090` (or trigger the `"Wary Services"` task) in the current session. For external Docker or Neo4j Desktop databases, start `wary serve` directly instead of `wary database autostart`.
   - Run `wary connect --register-hook` (pass `--client all` on multi-client machines; on Antigravity, `wary connect --client antigravity` configures MCP while `SessionStart`/`PreInvocation` hooks are registered in `~/.gemini/config/hooks.json` per `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md#other-clients`; keep read-only MCP auto-trust enabled as the intended default on Wary's loopback read-only server; never pass `--no-trust-mcp` unilaterally or fall back to untrusted `claude mcp add`. If Claude Code's auto-mode classifier blocks writing `~/.claude/settings.json`, ask the user to run that single command in their own terminal or approve it by name). Fresh installs also enable readable Markdown receipts with 14-day automatic expiry (`diagnostics.receipt_context: true`, `diagnostics.retention_days: 14`). Confirm `wary connect` reports `reader=reachable` once services are running.
   - After verifying one admitted source and fresh-chat recall, authorize `wary-memory` in `<WARY_ROOT>/data/state/destinations.json` (per `<WARY_ROOT>/kit/docs/OPERATOR.md#authorize-a-durable-group`) before enabling durable nightly capture (`wary schedule configure --source <kind>=<folder> --registry data/state/identity --profile local --dollars 0 --calls 80 --approve` and `wary schedule autostart`); `wary schedule configure --approve` fails fast if the target durable group is not yet approved. For a disposable trial schedule instead, pass `--group wary-dev-walkthrough --registry data/state/identity-walkthrough`.

## 5. Optional: Using Wary from your phone (opt-in remote access)

Keep Wary's own services loopback-only (`127.0.0.1:18090` for MCP and `127.0.0.1:19187` for Neo4j). Never bind them to `0.0.0.0`, forward those ports on a home router, or expose them to the public internet.

When the user asks how to use Wary from their phone or another screen, check which desktop/CLI clients are installed (`wary setup --status --json`) and walk them through connecting back to their Wary computer:

- **How it works:** The phone connects to an AI session running on the Wary computer, and that local session uses Wary's loopback hooks and read-only MCP as usual.
- **Google Antigravity (easiest):** Open the Antigravity phone app; it discovers open computer instances automatically and routes phone chats through your local Wary hooks and read-only MCP with no extra remote tunnel or SSH setup.
- **Claude Code:** Use Claude Code's built-in remote / mobile session control, or SSH from a phone terminal app over a private overlay network (such as Tailscale) into the Wary computer and run `claude`.
- **ChatGPT / Codex:** Use the ChatGPT mobile app's built-in remote/Codex workspace connection back to the Wary computer, or SSH over a private overlay network (such as Tailscale) and run `codex`.
- **VS Code, Cursor, or Windsurf:** Connect through the IDE's built-in remote tunnel or SSH workflow back to the host computer running Wary.
- **Host checks before finishing:**
  1. Confirm `wary database autostart` is enabled and `http://127.0.0.1:18090/health` returns `healthy`.
  2. Remind the user that the Wary computer must stay powered on and awake while connecting remotely (adjust sleep settings if they want reliable away-from-desk access).
  3. Prefer the client's built-in remote access or a private mesh VPN (such as Tailscale) over opening router port `22` to the public internet.
  4. On corporate or employer-managed laptops, pause for IT approval before enabling remote access or VPN software.

The same guide lives inside an installed kit at `<WARY_ROOT>/kit/docs/OPERATOR.md#use-wary-from-your-phone-or-another-device`.

## References

- Homepage: https://waryengine.com/
- Install Guide: https://waryengine.com/install/
- Short Install Router: https://waryengine.com/install.md
- How It Works: https://waryengine.com/how-it-works/
- 3D Temporal Memory Graph: https://waryengine.com/graph/
- End-User Quick Reference: https://waryengine.com/quick-reference/
- Security & Scrubbing Architecture: https://waryengine.com/security/
- Source & Releases: https://github.com/wary-engine/wary-engine
- Package: https://pypi.org/project/wary-engine/
