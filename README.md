# 📌 ThreadPin *(by Imagoviva)*

**Pin every AI thread. Never lose your flow.**

![ThreadPin board preview](docs/preview.svg)

Long AI conversations naturally branch into side bugs, quick questions, and new ideas. Later, finding where you left off is frustrating. **ThreadPin** gives your AI assistant an interactive **Sticky-Note (Post-it) board** and a **Save & Load Conversation** system so you can track every topic shift and jump back into any thread — across Antigravity, Claude, Cursor, VS Code, Windsurf, and Gemini CLI.

---

## ✨ What ThreadPin Does

- **📌 Automatic Topic-Shift Post-its**: Your AI silently creates a color-coded Post-it (`Main`, `Digression`, `Idea`, `Decision`, `To Resume`) whenever you pivot to a new topic — automatically parking the previous thread so nothing gets lost.
- **📁 Project Tabs & Filters**: Automatic tabs per project/tag, status filters (`Active`, `Parked`, `Done`), category filter, instant search, clickable related files, and one-click **Copy Markdown**.
- **💾 Save & Load Conversations (*Conversation Snapshots*)**: Save the full state of any conversation (summary, key decisions, next steps, related files, and linked Post-its) and reload it in one click in a brand-new chat — or export/import `.json` snapshots across different AIs and computers.
- **🧩 Works Everywhere**: Native interactive side-pane & sidebar UI in **Google Antigravity** (MCP App), plus automatic local browser board (`http://127.0.0.1:4173`) and Markdown support for **Claude Desktop / Code**, **Cursor**, **VS Code**, **Windsurf**, and **Gemini CLI**.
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

### Step 3 — Run the Guided Setup
```bash
npm run setup
```
The setup script automatically detects your installed AIs (**Antigravity, Claude Desktop, Cursor, VS Code, Gemini CLI**), backs up existing JSON configs (`.bak`), registers the MCP server, and installs the auto-tracking rules.

You can also target specific AIs directly:
```bash
npm run setup -- --antigravity --claude --cursor --vscode --gemini-cli
# Preview changes without writing files:
npm run setup -- --all --dry-run
```

Then set your Beta Key in your environment or MCP config:
```bash
IMAGOVIVA_LICENSE_KEY=IMV-XXXX-XXXX-XXXX
```

---

## 💬 Everyday Usage Examples

- **Open the board**: *"Open ThreadPin"* (or click **`+` → ThreadPin** in Antigravity's side pane, or open `http://127.0.0.1:4173` on Cursor / VS Code / Claude).
- **Automatic topic tracking**: Just chat normally — when you digress to a side bug or new idea, ThreadPin logs a Post-it and parks the previous topic automatically.
- **Resume a parked topic**: Click **↩ Riprendi in chat** on any Post-it (or ask *"What topics did we leave parked?"*).
- **Save a conversation**: *"Save this conversation as 'Launch Plan'"*
- **Load a saved conversation in a new chat**: Switch to the **💾 Conversazioni** tab and click **📂 Carica in chat** (or ask *"Load the 'Launch Plan' conversation"*).

---

## 🧩 Compatibility Matrix

| AI Client | MCP Tools | Auto-Tracking Rule | Interactive Board UI |
| :--- | :---: | :---: | :--- |
| **Google Antigravity** | ✅ | ✅ (`rules/AGENTS.md`) | ✅ Native Side Pane & Sidebar (MCP App) |
| **Claude Desktop / Code** | ✅ | ✅ (`CLAUDE.md`) | ✅ MCP App / Browser UI (`:4173`) |
| **Cursor** | ✅ | ✅ (`.cursor/rules/*.mdc`) | ✅ Browser UI (`http://127.0.0.1:4173`) |
| **VS Code (Copilot MCP)** | ✅ | ✅ (`AGENTS.md`) | ✅ Browser UI (`http://127.0.0.1:4173`) |
| **Windsurf / Gemini CLI** | ✅ | ✅ (`AGENTS.md`) | ✅ Browser UI (`http://127.0.0.1:4173`) |

---

## 📄 License & Brand Notice

**Proprietary Use-Only License — All Rights Reserved.**
Copyright © 2026 **Franca Roscilli — Imagoviva**.

- Personal, non-commercial installation and use is permitted under the terms of [LICENSE](LICENSE).
- Modification, redistribution, resale, commercial use, or use of the **Imagoviva** / **ThreadPin** name and logo requires prior written authorization.
- Free Beta Key: **[postits.imagoviva.dev](https://postits.imagoviva.dev)** · Commercial inquiries: `imagovivaproject@gmail.com`.
