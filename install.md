# Install Wary Engine (`v1.0.0-alpha.53` / `1.0.0a53`)

This page is the agent-readable bootstrap for **Wary Engine** on Windows, macOS, and Linux.
Read these instructions carefully, confirm host installs, screening rules, inference routing, and client configuration edits with the user before changing their machine, and never ask the user to paste secrets or confidential names into chat.

## Where Wary Runs (Desktop, Browser Chats, and Phone)

Explain this upfront on Turn 1 and ask which computer will be the user's Wary home before installing:

1. **Wary lives on your computer (`127.0.0.1`), not in the cloud.** That is what keeps it private, local-first, and subscription-free.
2. **Where live recall works:** inside desktop and CLI clients running on that computer (Antigravity, Codex, Claude Code, Claude Desktop, and local MCP clients). Plain browser tabs (`chatgpt.com`, `claude.ai`, `gemini.google.com`) cannot talk to `localhost`, so web tabs do not get live memory hooks.
3. **Working with browser chats and phones:**
   - **Past browser chats:** Wary's local browser exporter (`tools/chat-export/`) can pull past browser chats into your local memory so decisions made there are not lost.
   - **Using Wary from your phone or another screen:** connect back to your computer's local client over opt-in remote/SSH (Step 5 below). Default setup stays loopback-only (`127.0.0.1`) and never opens port `18090` to the internet.

## 1. Install into a dedicated virtual environment

Create a dedicated per-user virtual environment under `<WARY_ROOT>` (never inside `Downloads` or an extracted ZIP folder):
- **Windows:** `%LOCALAPPDATA%\Wary\.venv`
- **macOS:** `~/Library/Application Support/Wary/.venv`
- **Linux:** `~/.local/share/wary/.venv`

Install the pinned prebuilt wheel from PyPI (requires Python 3.11+; Windows Credential Manager is built in, and on macOS/Linux you can add `,keychain` inside brackets for `keyring` OS keychain storage instead of private `.env` fallback). Do **not** run `pip install .` or `pip install git+https://...` on a bare GitHub clone during alpha because the prebuilt wheel bundles the kit docs, PDFs, and skills.

**macOS:**
```sh
WARY_ROOT="$HOME/Library/Application Support/Wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.0a53"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Linux:**
```sh
WARY_ROOT="${XDG_DATA_HOME:-$HOME/.local/share}/wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.0a53"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Windows (PowerShell):**
```powershell
$WaryRoot = "$env:LOCALAPPDATA\Wary"
py -3 -m venv "$WaryRoot\.venv"
& "$WaryRoot\.venv\Scripts\python.exe" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.0a53"
& "$WaryRoot\.venv\Scripts\wary.exe" --version
```

Confirm `wary --version` prints `wary 1.0.0a53`.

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

- Pass `--client all` if multiple harnesses are installed (or `--client <name>` to target one). `--install-skills` always creates and populates `~/.agents/skills/` (used directly by Copilot, Cursor, and Gemini CLI) and links native skill directories where required (`~/.codex/skills/`, Antigravity `~/.gemini/config/skills/` unless already linked to `~/.agents/skills/`, `~/.codeium/windsurf/skills/`, and non-plugin `~/.claude/skills/`).
- If your agent runs inside a restricted sandbox that blocks writing to user `PATH` (for example Windows `HKCU\Environment\Path`), `wary setup --init` exits `1` with a clear `stderr` error after writing state and skills. Either re-run `--init` outside the sandbox / in the user's own terminal, or pass `--no-path` and keep calling `"<WARY_VENV_BIN>/wary"` directly.
- Once initialized, **continue from the installed canonical agent guide at `<WARY_ROOT>/kit/AGENTS.md`** (and `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md` / `INSTALL-HUMAN.md`) for full operation details.

## 4. Prerequisites and human-only gates

Before admitting any conversation or starting the graph:
1. **Neo4j Community 5.26 LTS + Java 21:**
   - **Managed local archive (recommended):**
     - **macOS:** install Java 21 (`brew install openjdk@21`) and extract the **Neo4j Community 5.26 LTS** tarball from [Neo4j Deployment Center](https://neo4j.com/deployment-center/) into `~/Library/Application Support/Wary/vendor/neo4j` (do **not** use unversioned `brew install neo4j`, which installs 2025/2026+ CalVer rather than 5.26 LTS).
     - **Windows:** install Java 21 (`winget install EclipseAdoptium.Temurin.21.JDK`) and extract Neo4j Community 5.26 LTS ZIP into `%LOCALAPPDATA%\Wary\vendor\neo4j`.
     - **Linux:** install Java 21 (for example Temurin 21 / `openjdk-21-jdk`) and extract Neo4j Community 5.26 LTS tarball into `~/.local/share/wary/vendor/neo4j`.
     - Start loopback-only Neo4j on Bolt `:19187` with `wary database start --home "<NEO4J_HOME>"`.
   - **External Neo4j Desktop or loopback Docker (`neo4j:5.26`):** do not run `wary database start --home`; instead set `NEO4J_URI`, `NEO4J_DATABASE`, `NEO4J_USER`, and `NEO4J_PASSWORD` (via `wary setup --secrets` or `<WARY_ROOT>/.env`) as documented in `<WARY_ROOT>/kit/docs/INSTALL-HUMAN.md#create-the-disposable-neo4j-target`.
2. **Confidential screening (human terminal only, never in AI chat):**
   - Have the user run `wary setup --screen` in their own terminal (or edit `<WARY_ROOT>/data/screen.txt` locally) to add confidential client/project names or explicitly confirm no confidential rules are needed (`policy: no-confidential-rules`). Wary fails closed until this is set.
3. **Embeddings and model route:**
   - On no-GPU laptops, Apple Silicon Macs without a local LLM API, or GPU machines running a chat-only local server without a dedicated embedding server on `:18081`, run `wary setup --download-cpu-onnx` (~228 MB for in-process Nomic + MiniLM ONNX) with user approval. On no-GPU machines this pairs with the user's signed-in Claude Code (`claude-seat`) or Codex (`codex-seat`) account at `$0` extra API spend (if your CLI harness is installed but signed out, sign in first via `codex login` or `claude`).
   - On GPU machines running a local OpenAI-compatible server (`llama-server` `:18082`, Ollama `:11434`, or LM Studio `:1234`), configure `WARY_LOCAL_LLM_URL` and `WARY_LOCAL_LLM_MODEL` for 100% local chat inference, and either use `--download-cpu-onnx` or run a loopback embedding endpoint (`:18081` or `WARY_LOCAL_EMBEDDING_URL`).
   - **Initialize the empty local database's embedding space (required before `wary serve` on a fresh local-profile database):** run `wary database init-embeddings` (verifies the database is empty, builds Graphiti indexes, waits for indexes to come online, and writes `embedding-profile.json` while keeping `wary serve` strictly read-only; refuses any populated unregistered or incompatible database; skip this on `--profile api` OpenAI databases).
4. **Start services with autostart, connect MCP/hook, and enable nightly capture:**
   - **Managed local Neo4j (default):** with user approval, run `wary database autostart` so loopback Neo4j (`:19187`) and the read-only MCP reader (`:18090`, using `graphiti.group_id` from `<WARY_ROOT>/config/wary.yaml`, default `wary-dev-local`) start automatically at sign-in and survive reboots (without autostart, recall stops after every reboot). On Windows, registering the logon task takes effect at next sign-in, so also start `wary serve --config "<WARY_ROOT>/config/wary.yaml" --transport http --host 127.0.0.1 --port 18090` (or trigger the `"Wary Services"` task) in the current session. For external Docker or Neo4j Desktop databases, start `wary serve` directly instead of `wary database autostart`.
   - Run `wary connect --register-hook` (if Claude Code's auto-mode classifier blocks writing `~/.claude/settings.json`, ask the user to run that single command in their own terminal or approve it by name). Confirm it reports `reader=reachable` once services are running.
   - After verifying one admitted source and fresh-chat recall, configure capped nightly capture reusing the **same** group and identity registry (for example `wary schedule configure --source <kind>=<folder> --registry data/state/identity --profile local --dollars 0 --calls 80 --approve` and `wary schedule autostart`).

## 5. Optional: Using Wary from your phone (opt-in remote / SSH)

Keep default setup strictly loopback-only (`127.0.0.1`). Offer remote access **only** if the user asks to use Wary away from their desk:

- Stick to their coding client's built-in remote/SSH connection back to their Wary computer (for example, the ChatGPT iOS app's Codex remote/SSH connection, Claude Code remote/SSH, or Antigravity over web/SSH).
- Never bind `wary serve` (`:18090`) or Neo4j (`:19187`) to `0.0.0.0` or expose those ports to the public internet.

## References

- Homepage: https://waryengine.com/
- Plain-English Overview: https://waryengine.com/overview/
- How It Works: https://waryengine.com/how-it-works/
- 3D Temporal Memory Graph: https://waryengine.com/graph/
- End-User Quick Reference: https://waryengine.com/quick-reference/
- Security & Scrubbing Architecture: https://waryengine.com/security/
- Source & Releases: https://github.com/wary-engine/wary-engine
- Package: https://pypi.org/project/wary-engine/
