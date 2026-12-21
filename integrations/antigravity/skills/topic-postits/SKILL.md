---
name: topic-postits
description: Manage the interactive Topic Post-it board — open the board, review parked topics, resume a previous thread, update or archive post-its, and export the summary as Markdown. Use when the user asks for their post-it summary, parked topics, or topic history.
---

# Topic Post-its Skill

Use the `topic-postits` MCP tools to help the user navigate multi-topic conversations:

- **Open the visual board**: Call `open_board` to open or refresh the interactive **Sommario Post-it** side pane.
- **Find parked or past topics**: Call `list_postits` (e.g. `status: "parked"` or `query: "<keyword>"`) and present a concise overview so the user can pick what to resume.
- **Log a topic shift**: Call `add_postit` with a short `title`, concise `summary`, appropriate `category` (`main`, `digression`, `idea`, `decision`, `todo`), and a ready-to-use `resumePrompt`.
- **Update or complete**: Call `update_postit` to mark a topic `done`, `parked`, or `active`, or to pin/unpin it.
- **Export**: Call `export_markdown` when the user wants a clean Markdown summary of the board.
