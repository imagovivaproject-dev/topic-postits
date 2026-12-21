# 📌 ThreadPin *(by Imagoviva)*

> 🇬🇧 **English** | 🇮🇹 [Italiano](README.it.md) | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇩🇪 [Deutsch](README.de.md)

**Pin every AI thread. Never lose your flow.**

![ThreadPin board preview](docs/preview.svg)

Long AI conversations naturally branch into side bugs, quick questions, and new ideas. Later, finding where you left off is frustrating. **ThreadPin** gives your AI assistant an interactive **Sticky-Note (Post-it) board** and a **Save & Load Conversation** system so you can track every topic shift and jump back into any thread — across **Google Antigravity, Claude Desktop / Code, Cursor, VS Code, Windsurf, and Gemini CLI**.

---

## ✨ What ThreadPin Does

- **📌 Automatic Topic-Shift Post-its**: Your AI silently creates color-coded Post-its (`Main`, `Digression`, `Idea`, `Decision`, `To Resume`) whenever you pivot to a new topic — automatically parking the previous thread so nothing gets lost.
- **🔒 Focus Mode beside your chat**: In Antigravity's side pane, ThreadPin opens focused **only on the current project's Post-its** (zero clutter from other projects), with a clean 2-tab layout: **`📌 Post-it`** and **`📁 Progetti`**.
- **📁 Projects & Conversation Snapshots (`Salva su ThreadPin`)**: Save any conversation with one click (**`💾 Salva chat`**) or by typing **`Salva su ThreadPin`**. Inside **`📁 Progetti`**, each project shows a plain-language **`🧩 Cosa fa l'app`** blurb, **`🔍 Esamina`** (full summary, decisions, next steps, clickable files), **`📂 Carica in chat`**, and **`.json` export/import**.
- **⬇ Save as Markdown (`.md`)**: Download all visible Post-its (**`⬇ Salva .md`**) or any single Post-it (**`⬇`** on each card) directly to your computer.
- **🔄 Auto-Refresh**: Automatically syncs whenever you switch back to ThreadPin from another chat.
- **🔒 100% Local Data**: Your Post-its and conversation snapshots stay locally on your machine.

---

## 🚀 Download & Activate in 3 Steps

### Prerequisites
- [Node.js](https://nodejs.org/) `>= 20`

### Step 1 — Get your Free Beta Key
Visit **[postits.imagoviva.dev](https://postits.imagoviva.dev)**, enter your email, and copy your personal Beta Key (`IMV-...`).

### Step 2 — Download ThreadPin
Clone this repository (or download the latest zip from [Releases](https://github.com/imagovivaproject-dev/topic-postits/releases)):
```bash
git clone https://github.com/imagovivaproject-dev/topic-postits.git
cd topic-postits
```
*(No `npm install` or build step required — the ready-to-run bundle is already included!)*

### Step 3 — Run the Guided Multi-AI Setup
```bash
npm run setup
```
The setup script automatically detects your installed AIs, backs up existing JSON configs (`.bak`), registers the MCP server, and installs the auto-tracking rules.

You can also target specific AIs directly:
```bash
npm run setup -- --antigravity --claude --cursor --vscode --gemini-cli
# Preview changes without modifying any files:
npm run setup -- --all --dry-run
# Also add project-level rules to a specific workspace:
npm run setup -- --cursor --project /path/to/your/project
```

Then set your Beta Key in your environment or MCP config:
```bash
IMAGOVIVA_LICENSE_KEY=IMV-XXXX-XXXX-XXXX
```

---

## 🛠️ Manual Installation by Platform (Optional)

- **Google Antigravity**: Run `npm run install:antigravity` (installs the full plugin with native side pane & sidebar UI to `~/.gemini/config/plugins/topic-postits/`).
- **Claude Desktop / Claude Code**: Add [`integrations/claude/claude_desktop_config.snippet.json`](integrations/claude/claude_desktop_config.snippet.json) to your Claude MCP config and copy [`integrations/claude/CLAUDE.md`](integrations/claude/CLAUDE.md) into `~/.claude/CLAUDE.md`.
- **Cursor**: Copy [`integrations/cursor/mcp.json`](integrations/cursor/mcp.json) to `~/.cursor/mcp.json` and [`integrations/cursor/topic-postits.mdc`](integrations/cursor/topic-postits.mdc) to `~/.cursor/rules/topic-postits.mdc`. Open `http://127.0.0.1:4173` in your browser for the interactive board.
- **VS Code (Copilot MCP)**: Add [`integrations/vscode/mcp.json`](integrations/vscode/mcp.json) to your VS Code User `mcp.json` and copy [`integrations/generic/AGENTS.md`](integrations/generic/AGENTS.md).
- **Windsurf / Gemini CLI / Other MCP Clients**: Point your MCP config to `node /ABS/PATH/TO/topic-postits/dist/server.js --web-port=4173` and copy [`integrations/generic/AGENTS.md`](integrations/generic/AGENTS.md).

---

## 💬 Everyday Usage

- **Save a conversation + Post-its**: Click **`💾 Salva chat`** or type **`Salva su ThreadPin`**.
- **Inspect or reload a saved project**: Open the **`📁 Progetti`** tab → click a project → **`🔍 Esamina`** or **`📂 Carica in chat`**.
- **Resume a parked Post-it**: Click **`↩ Riprendi in chat`** on any Post-it.
- **Save Post-its to disk**: Click **`⬇ Salva .md`** (all visible) or **`⬇`** on any single Post-it.

---

## 💬 Feedback, Bug Reports & Feature Requests

Found a bug or have an idea for a new feature?
- **[🐛 Report a Bug (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=ThreadPin%20Bug%20Report)**
- **[💡 Suggest a Feature (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=ThreadPin%20Feature%20Idea)**
- Or open a [GitHub Issue](https://github.com/imagovivaproject-dev/topic-postits/issues).

---

## 📄 License & Brand Notice

**Proprietary Use-Only License — All Rights Reserved.**
Copyright © 2026 **Franca Roscilli — Imagoviva**.

- Personal, non-commercial installation and use is permitted under the terms of [LICENSE](LICENSE).
- Modification, redistribution, resale, commercial use, or use of the **Imagoviva** / **ThreadPin** name and logo requires prior written authorization.
- Free Beta Key: **[postits.imagoviva.dev](https://postits.imagoviva.dev)** · Commercial inquiries: `imagovivaproject@gmail.com`.
