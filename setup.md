# Local Setup Runbook: Wary Engine (`v1.0.1` / `1.0.1`)

This runbook is for **local desktop and CLI AI agents** with direct terminal and filesystem access on Windows, macOS, or Linux.

**Scope:**
- Requires local terminal and filesystem access. In a browser tab or phone app, use `https://waryengine.com/install/` instead.
- Follow your host client's normal confirmation rules. Start at [Already installed? Upgrade in place](#already-installed-upgrade-in-place) if `<WARY_ROOT>/.venv` already exists.
- Always get explicit user input before setting confidential screening rules (`data/screen.txt`), sending text off-machine or to a paid API, installing a desktop AI app, or registering logon tasks on corporate-managed hardware. Store credentials in the OS credential vault (`wary setup --secrets --window`), not in chat or plaintext `.env` (if a Linux host has no working OS keyring and managed Neo4j falls back to a permission-restricted `0600` `.env`, disclose that fallback before proceeding).

## 0. Infer the local environment first

Inspect OS, current AI client, installed harnesses, Python/Java/Neo4j, and GPU hardware before asking questions.

1. **Check for an existing Wary install first:** inspect `<WARY_ROOT>/.venv` (`%LOCALAPPDATA%\Wary\.venv` on Windows, `~/Library/Application Support/Wary/.venv` on macOS, `${XDG_DATA_HOME:-$HOME/.local/share}/wary/.venv` on Linux) and run `"<WARY_VENV_BIN>/wary" --version`:
   - **Matches target release:** Do **not** reinstall or reinitialize; verify `wary setup --status --json`, `http://127.0.0.1:18090/health`, and client bindings.
   - **Older version:** Jump straight to [Already installed? Upgrade in place](#already-installed-upgrade-in-place).
   - **Newer version:** Do not downgrade automatically; ask first.
   - **`.venv` exists but `wary` is missing/broken:** Preserve existing data/config and repair the package inside the existing `.venv`.
2. **Client support:**
   - **Automatic turn-time hooks + read-only MCP + skills:** Claude Code (`claude`), Codex (`codex`), Antigravity (`antigravity`), Gemini CLI (`gemini-cli`).
   - **On-demand read-only MCP + skills (no automatic prompt hook yet):** Claude Desktop (`claude-desktop`), Cursor (`cursor`), Windsurf (`windsurf`), VS Code Copilot (`copilot`).
3. **Missing prerequisites (`Python 3.11+`, `Java 21`, `Neo4j 5.26 LTS`):**
   - Install when permitted, using portable archives under `<WARY_ROOT>/vendor/` when corporate/admin policy blocks `winget` or system installers. Never run unverified third-party install scripts.

## Already installed? Upgrade in place

If `<WARY_ROOT>/.venv` has an earlier build, **upgrade in place in this order** (skip fresh-install steps):

1. **Stop `wary serve` before running `pip`:**
   - **Windows:** `Stop-ScheduledTask -TaskName "Wary Services"` (if enabled) and stop any running `wary.exe` / `wary serve` process so `.venv\Scripts\wary.exe` is unlocked.
   - **macOS:** `launchctl bootout "gui/$(id -u)/dev.wary.services"` (or stop manual `wary serve`).
   - **Linux:** `systemctl --user stop wary-services.service` (or stop manual `wary serve`).
2. **Upgrade the wheel inside the existing `.venv`:**
   - Run `"<WARY_VENV_PYTHON>" -m pip --disable-pip-version-check install --upgrade "wary-engine[local]==1.0.1"` (add `,keychain` on Linux if used).
   - Confirm `"<WARY_VENV_BIN>/wary" --version` prints `wary 1.0.1`.
3. **Refresh skills and client bindings:**
   - Run `"<WARY_VENV_BIN>/wary" setup --install-skills` (pass `--client all` on multi-client machines).
   - Run `"<WARY_VENV_BIN>/wary" connect --register-hook` (pass `--client all` on multi-client machines; Antigravity: `"<WARY_VENV_BIN>/wary" connect --client antigravity`) and review any printed config warnings.
4. **Restart services and verify:**
   - Run `"<WARY_VENV_BIN>/wary" database autostart` (on Windows also `Start-ScheduledTask -TaskName "Wary Services"`, or restart `wary serve` directly for external Neo4j) and confirm `http://127.0.0.1:18090/health` returns `healthy`.
5. **Preserve state:** Do **not** re-run `wary database init-embeddings`, screening setup, or `wary database start --home`. Your graph, `data/screen.txt`, `config/wary.yaml`, and hook settings stay untouched.

## 1. Install into a dedicated virtual environment

Create a per-user virtual environment under `<WARY_ROOT>` (never inside `Downloads` or an extracted ZIP folder):

**macOS:**
```sh
WARY_ROOT="$HOME/Library/Application Support/Wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.1"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Linux:**
```sh
WARY_ROOT="${XDG_DATA_HOME:-$HOME/.local/share}/wary"
python3 -m venv "$WARY_ROOT/.venv"
"$WARY_ROOT/.venv/bin/python" -m pip --disable-pip-version-check install "wary-engine[local,keychain]==1.0.1"
"$WARY_ROOT/.venv/bin/wary" --version
```

**Windows (PowerShell):**
```powershell
$WaryRoot = "$env:LOCALAPPDATA\Wary"
py -3 -m venv "$WaryRoot\.venv"
& "$WaryRoot\.venv\Scripts\python.exe" -m pip --disable-pip-version-check install "wary-engine[local]==1.0.1"
& "$WaryRoot\.venv\Scripts\wary.exe" --version
```

Confirm `wary --version` prints `wary 1.0.1`.

## 2. Try the offline example and inspect the host

```sh
"<WARY_VENV_BIN>/wary" example
"<WARY_VENV_BIN>/wary" setup --status --json
```

`wary example` runs offline with zero database or API keys. `wary setup --status --json` reports OS, Python, GPU, local model endpoints, Neo4j discovery, detected coding harnesses, and `recommended_routes`.

## 3. Initialize state and install skills

```sh
"<WARY_VENV_BIN>/wary" setup --init --install-skills
```

- Pass `--client all` on multi-client machines (or `--client <name>` for one). If a sandbox blocks user `PATH` writes, re-run `--init` outside the sandbox or pass `--no-path` and call `"<WARY_VENV_BIN>/wary"` directly.
- **Hand off to the installed kit docs:** once initialized, follow `<WARY_ROOT>/kit/AGENTS.md`, `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md`, and `<WARY_ROOT>/kit/docs/OPERATOR.md` (including phone/remote access over loopback-only clients) for full setup and daily operation.

## 4. Human-gated setup checkpoints

Before admitting transcripts or starting recall, clear these four checkpoints (full commands live in `<WARY_ROOT>/kit/docs/INSTALL-AGENT.md`):

1. **Neo4j Community 5.26 LTS + Java 21:** Extract Neo4j 5.26 LTS (not unversioned `brew install neo4j` CalVer) and Java 21 (Adoptium Temurin 21 portable ZIP under `<WARY_ROOT>/vendor/jdk` works with zero admin rights) and start loopback-only Neo4j on Bolt `:19187` via `wary database start --home "<NEO4J_HOME>"`. For external Neo4j or API keys, enter secrets via `wary setup --secrets --window --key <NAME>`.
2. **Confidential screening (`data/screen.txt`):** Convert the user's plain-English list (client/project names, matter codes, internal domains, or personal `policy: no-confidential-rules`) into `name:` / `pattern:` rules and confirm the proposed block before writing. Wary fails closed until set.
3. **Embeddings and model route:** On no-GPU or chat-only local machines, confirm and run `wary setup --download-cpu-onnx` (~228 MB) paired with a local server or signed-in CLI seat (`claude-seat` / `codex-seat` at `$0` extra API spend). On a fresh local-profile database, run `wary database init-embeddings` before starting `wary serve`.
4. **Autostart, connect, and scheduled capture:** Confirm `wary database autostart` (on Windows also start `"Wary Services"` for the current session), run `wary connect --register-hook` (`reader=reachable`), authorize `wary-memory` with `wary setup --authorize-group wary-memory` after confirming `owner.name`/`owner.slug`, verify one admitted source + fresh-chat recall, and enable nightly capture with `wary schedule configure ... --approve` and `wary schedule autostart`.

## References

- Homepage: https://waryengine.com/
- Install Guide: https://waryengine.com/install/
- How It Works & Quick Reference: https://waryengine.com/how-it-works/
- 3D Temporal Memory Graph: https://waryengine.com/graph/
- Benchmarks: https://waryengine.com/benchmarks/
- Engineering Notes & Essays: https://waryengine.com/notes/
- Security & Scrubbing Architecture: https://waryengine.com/security/
- Source & Releases: https://github.com/wary-engine/wary-engine
- Package: https://pypi.org/project/wary-engine/
