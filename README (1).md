# JINI Phase 1 Foundation
Modules in `jini/core.py`: owner auth (PBKDF2), permission manager (owner-only, password re-confirmation), versioned config, hash-chained audit log, task queue, SQLite memory, agent registry, developer framework (propose, test, owner-approved install, rollback). Dashboard in `web/index.html`.

## Known limitations
- Agents are registered but not yet executing work; there is no LLM integration yet (Phase 2: measure device, pick a local model).
- Proposal testing runs in a temp dir and subprocess with timeout, NOT an OS sandbox. Review code before installing.
- Sessions are in memory (lost on restart); no login rate-limiting or TLS yet.
- Dashboard was not browser-tested in this environment; the API is tested.
