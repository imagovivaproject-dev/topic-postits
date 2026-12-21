# 📌 ThreadPin *(by Imagoviva)*

**Pin every AI thread. Never lose your flow.**

An interactive Sticky-Note (Post-it) board & MCP Server (`topic-postits`) that automatically tracks topic shifts, digressions, ideas, and parked threads across AI conversations.

![ThreadPin board preview](docs/preview.svg)

When working with AI coding assistants, long conversations naturally branch into side bugs, quick questions, and new ideas. Later, finding where you left off becomes painful. `topic-postits` gives your AI a lightweight sticky-note board that automatically captures topic changes and lets you jump back into any parked thread in one click.

---

## ✨ Features

- **Automatic Topic-Shift Tracking**: Bundled AI rules instruct your assistant to silently log a Post-it whenever you pivot to a new topic or digression — automatically parking the previous active thread so nothing gets lost.
- **Interactive Post-it Board (MCP App)**: Native side-pane & sidebar UI in **Antigravity** (SEP-1865 MCP App) with light/dark theme sync, search, status filters (`Active`, `Parked`, `Done`), pinning, and **one-click "Resume in chat"**.
- **Works Across All MCP-Compatible AIs**: Ready-to-use configs and rules for **Antigravity**, **Claude Desktop / Claude Code**, **Cursor**, **VS Code (Copilot MCP)**, **Windsurf**, **Gemini CLI**, and any other MCP client.
- **Markdown + Optional Browser Viewer Fallback**: Every tool returns clean Markdown for text-only clients, and passing `--web-port=4173` serves the exact same interactive Post-it board on `http://127.0.0.1:4173`.
- **100% Local & Private**: Stored as a simple atomic JSON file (`postits.json`) on your machine.

---

## 🧩 Compatibility Matrix

| AI Client | MCP Tools | Auto-Tracking Rule | Interactive Board UI |
| :--- | :---: | :---: | :--- |
| **Google Antigravity** | ✅ | ✅ (`rules/AGENTS.md`) | ✅ Native Side Pane & Sidebar (MCP App) |
| **Claude Desktop / Code** | ✅ | ✅ (`CLAUDE.md`) | ✅ MCP App / Markdown + `--web-port` |
| **Cursor** | ✅ | ✅ (`.cursor/rules/*.mdc`) | ✅ Markdown + `--web-port` browser UI |
| **VS Code (Copilot MCP)** | ✅ | ✅ (`AGENTS.md`) | ✅ Markdown + `--web-port` browser UI |
| **Windsurf / Gemini CLI / Others** | ✅ | ✅ (`AGENTS.md`) | ✅ Markdown + `--web-port` browser UI |

---

## 🚀 Quickstart

### Prerequisites
- Node.js `>= 20`

### Build from source
```bash
git clone https://github.com/<your-username>/topic-postits.git
cd topic-postits
npm install
npm run build
```

### Quick Setup (All AIs — Recommended)
Run the guided installer to automatically detect and configure your installed AIs (with safe `.bak` JSON backups and automatic rules):
```bash
npm run setup
```
Or target specific AIs directly:
```bash
npm run setup -- --antigravity --claude --cursor --vscode --gemini-cli
# Preview without writing files:
npm run setup -- --all --dry-run
# Also add project-level rules to a specific repo:
npm run setup -- --cursor --project /path/to/your/project
```

### Manual Setup (Optional)

#### 1. Google Antigravity (Full Plugin + Interactive Side Pane)
```bash
npm run install:antigravity
```
This installs the complete plugin (MCP server, `Sommario Post-it` side-pane UI, always-on rule, and skill) into `~/.gemini/config/plugins/topic-postits/`.
Open the side pane (`+` → **Sommario Post-it**) or ask Antigravity: *"Apri la bacheca Sommario Post-it"*.

### 2. Claude Desktop / Claude Code
1. Add the snippet from [`integrations/claude/claude_desktop_config.snippet.json`](integrations/claude/claude_desktop_config.snippet.json) to your Claude MCP config (replace `/ABS/PATH/TO/topic-postits`).
2. Copy [`integrations/claude/CLAUDE.md`](integrations/claude/CLAUDE.md) into your project's `CLAUDE.md` (or `~/.claude/CLAUDE.md`).

### 3. Cursor
1. Copy [`integrations/cursor/mcp.json`](integrations/cursor/mcp.json) to `.cursor/mcp.json` (update the absolute path).
2. Copy [`integrations/cursor/topic-postits.mdc`](integrations/cursor/topic-postits.mdc) to `.cursor/rules/topic-postits.mdc`.
3. Open `http://127.0.0.1:4173` in your browser to view the live Post-it board.

### 4. VS Code / Windsurf / Gemini CLI / Other MCP Clients
- Use [`integrations/vscode/mcp.json`](integrations/vscode/mcp.json) for VS Code MCP setup.
- Copy [`integrations/generic/AGENTS.md`](integrations/generic/AGENTS.md) into your AI's system instructions / `AGENTS.md`.

---

## 🛠️ MCP Tools Reference

| Tool | Visibility | Description |
| :--- | :--- | :--- |
| `open_board` | Model + UI | Opens/refreshes the interactive Post-it board (and returns a Markdown summary). |
| `add_postit` | Model + UI | Creates a new Post-it (`main`, `digression`, `idea`, `decision`, `todo`). Auto-parks previous active Post-its by default. |
| `update_postit` | Model + UI | Updates status (`active`, `parked`, `done`), summary, category, pin, or resume prompt. |
| `list_postits` | Model | Lists and filters Post-its by status, category, or search query. |
| `export_markdown` | Model | Exports the board as clean Markdown. |
| `app_get_board`, `app_upsert_postit`, `app_delete_postit`, `app_clear_done` | App-only | Direct UI state mutations without involving the LLM. |

### CLI Options
- `--data-dir=<path>` (or `TOPIC_POSTITS_DATA_DIR`): Directory where `postits.json` is stored (default: `~/.topic-postits`).
- `--web-port=<port>` (or `TOPIC_POSTITS_WEB_PORT`): Optional local HTTP port on `127.0.0.1` to view/edit the Post-it board in any browser.

---

## 🧪 Development & Testing

```bash
npm run typecheck
npm run build
npm test
```

---

## 📄 License & Brand Notice

**Proprietary Use-Only License — All Rights Reserved.**
Copyright © 2026 **Franca Roscilli — Imagoviva**.

- Personal, non-commercial installation and use is permitted under the terms of [LICENSE](LICENSE).
- Modification, redistribution, resale, commercial use, or use of the **Imagoviva** name/logo requires prior written authorization.
- Get your free Beta Key or inquire about commercial licensing at [imagoviva.dev](https://imagoviva.dev) or `imagovivaproject@gmail.com`.
