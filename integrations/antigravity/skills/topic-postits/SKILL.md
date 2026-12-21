---
name: topic-postits
description: Manage the interactive Topic Post-it board — open the board, review parked topics, resume a previous thread, update or archive post-its, and export the summary as Markdown. Use when the user asks for their post-it summary, parked topics, or topic history.
---

# Topic Post-its Skill

Use the `topic-postits` MCP tools to help the user navigate multi-topic conversations:

- **Open the visual board**: Call `open_board({ folder: "<current-project-name>" })` so ThreadPin opens focused ONLY on the current conversation/project's Post-its (omit `folder` only if the user explicitly asks for all projects).
- **Find parked or past topics**: Call `list_postits` (e.g. `status: "parked"` or `query: "<keyword>"`) and present a concise overview so the user can pick what to resume.
- **Log a topic shift**: Call `add_postit` with a short `title`, concise `summary`, appropriate `category` (`main`, `digression`, `idea`, `decision`, `todo`), and a ready-to-use `resumePrompt`.
- **Update or complete**: Call `update_postit` to mark a topic `done`, `parked`, or `active`, or to pin/unpin it.
- **Export**: Call `export_markdown` when the user wants a clean Markdown summary of the board.
- **Save a conversation**: When the user asks to save the current conversation (e.g. *"Salva questa conversazione"*), call `save_snapshot` with a clear `name`, `topicTag`, `appOverview` (1–2 plain, everyday sentences explaining what the app actually does for the user, with NO technical jargon, e.g. *"Questa app crea testi da video YouTube"*), executive `summary`, `decisions`, `nextSteps`, and `relatedFiles`.
- **Load a saved conversation**: When the user asks to list or load a previous conversation (e.g. *"Carica la conversazione X"*), call `list_snapshots` or `load_snapshot` to restore the full context immediately.
