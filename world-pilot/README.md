# World 001 | Private merge pilot

Two adjacent original synthetic spaces, one world and one automated contribution ledger. This is a tiny two-dimensional one-metre grid prototype, separate from The Long Frost. The same account/AI is used for both proposals; this does not demonstrate two independent humans.

- `modules/`: each bounded contribution is a small JSON object, one distinct file per object.
- `core.cjs`: deterministic event replay, schema and geometry validation, receipt history.
- `tests.cjs`: runnable unit tests (Node 20+; no packages).
- `collect.cjs`: read-only GitHub metadata fetch, first-parent merge replay, blob verification, scan for unlogged direct changes and rebuild reports.
- `generated/`: accepted event export, manifest, and offline HTML explorer. Open index.html locally, no server or external requests needed.
- [Constitution](CONSTITUTION.md): technical checks versus human governance.

Run `node world-pilot/tests.cjs`. For a live rebuild, configure a read-only GitHub token in the environment (do not paste it in chat, commit it, or use a write token) and run `node world-pilot/collect.cjs`. The output is local; it does not push, merge, or deploy. A future Actions workflow can call this on an approved branch after checking quota; no paid or scheduled Actions runs are enabled by this pilot. Restore prior state by replaying the previously accepted event prefix; maintainers must review a real rollback PR. New/changed objects with stale previous blob SHA, duplicate ID, unknown schema, invalid port, unreviewed sources, or overlap fail validation. Current world modules use one layer and no real locations. No root license is granted here.
