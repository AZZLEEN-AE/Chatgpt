# JINI Phase 1: Android (Termux) installation

1. Install Termux from F-Droid (the Play Store build is outdated).
2. `pkg update && pkg install python git`
3. Copy or clone this folder, then `cd jini`
4. `python -m jini init`   (set the owner password, min 10 chars)
5. `python -m jini`        (serves http://127.0.0.1:8765)
6. Open that address in the phone browser and sign in.

Notes
- No pip packages are needed (Python standard library + SQLite only).
- The server binds to 127.0.0.1. To reach it from another device set `JINI_HOST=0.0.0.0`; there is no TLS, so use only on a trusted network.
- Run tests: `python -m unittest discover -s tests -t .`
- Back up `data/jini.db`; it holds owner hash, memory, tasks, audit log and module versions.
