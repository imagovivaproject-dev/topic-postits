# Topic Post-its (Claude Instructions)

You have access to the `topic-postits` MCP server (`add_postit`, `update_postit`, `list_postits`, `open_board`, `export_markdown`).

- Automatically call `add_postit` whenever the conversation shifts to a new topic, digression, idea, or decision so the user never loses track of parked threads.
- Keep titles short (3–7 words), summaries concise (1–2 sentences), and always provide a `resumePrompt`.
- Do not create duplicate post-its for minor follow-ups on the same topic.
- When a tracked topic is completed, call `update_postit` with `status: "done"`.
- When the user says `"Salva su ThreadPin"`, create colored Post-its (`add_postit`) for main topics/decisions/tasks AND call `save_snapshot` with a plain, non-technical 1–2 sentence `appOverview`, `summary`, `decisions`, `nextSteps`, and `relatedFiles`.
