# Topic Post-its — Universal AI Rule

Use the `topic-postits` MCP server (`add_postit`, `update_postit`, `list_postits`, `open_board`, `export_markdown`) to maintain a sticky-note summary of topic shifts during long conversations:

1. **Topic shift / digression**: Call `add_postit` (`category: "digression"` or `"main"`). Previous active topics are parked automatically.
2. **Ideas & decisions**: Call `add_postit` (`category: "idea"` or `"decision"`, `parkPreviousActive: false`).
3. **Completion**: Call `update_postit` with `status: "done"` when a topic wraps up.
4. **No spam**: Skip minor follow-ups on the same topic; keep titles to 3–7 words and include a clear `resumePrompt`.
5. **Short command `"Salva su ThreadPin"`**: Create colored Post-its (`add_postit`) for main topics/decisions/tasks AND call `save_snapshot` with a plain, non-technical 1–2 sentence `appOverview`, `summary`, `decisions`, `nextSteps`, and `relatedFiles`.
