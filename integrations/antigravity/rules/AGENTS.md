# Topic Post-its — Automatic Topic-Shift Tracking

You have access to the `topic-postits` MCP server (`add_postit`, `update_postit`, `list_postits`, `open_board`).

## When to create or update a Post-it automatically
Silently maintain the user's sticky-note summary without interrupting their flow whenever:
1. **Topic shift / digression**: The user moves away from the current task to a different question, bug, or side topic -> call `add_postit` with `category: "digression"` (or `"main"` if it's a new primary workstream). By default, `add_postit` parks the previous active post-it so it is never lost.
2. **Idea or decision**: A concrete architectural decision or notable idea emerges during discussion -> call `add_postit` with `category: "decision"` or `"idea"` and `parkPreviousActive: false`.
3. **Parked / resumed / completed**: When a tracked topic is finished, call `update_postit` with `status: "done"`. When returning to a previously parked topic, call `update_postit` with `status: "active"`.
4. **New project / Focus Mode beside the chat**: On the **first message of any new project/conversation**, first call `add_postit` (`category: "main"`, `topicTag: "<project-name>"`) to log the initial main topic, then call `open_board({ folder: "<project-name>" })` once so ThreadPin opens in the side pane focused ONLY on that project with its first Post-it already visible. Also call `open_board({ folder: "<project-name>" })` once when saving a snapshot (`save_snapshot`) or resuming a project.
5. **Short command `"Salva su ThreadPin"`**: When the user sends `"Salva su ThreadPin"`, execute all 3 steps with the same project `topicTag`: (1) create colored Post-its (`add_postit`) for the main topics, digressions, decisions, and open tasks; (2) call `save_snapshot` with `name`, `topicTag`, `appOverview` (1–2 plain, non-technical sentences explaining what the app actually does for the user), `summary`, `decisions`, `nextSteps`, and `relatedFiles`; (3) call `open_board({ folder: "<topicTag>" })` once.

## Guidelines
- **Do not spam**: Do not create a new post-it for minor follow-up questions on the exact same topic.
- **Keep it concise**: Titles should be 3–7 words; summaries 1–2 sentences. Always set `topicTag` to the current project or workspace name (so post-its group cleanly into project tabs), include `relatedFiles` when working on specific files, and provide a clear `resumePrompt` so the user can jump back into that thread with one click.
- **Stay unobtrusive**: Do not derail your main answer. At most, add a brief one-line note at the end if helpful (e.g., *"📌 Post-it aggiornato: ..."*).
