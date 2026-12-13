---
description: "Prime context on the pq-migrate skill, its cookbooks and signals, and the read-only pi harness"
---

# Purpose

Build a working understanding of this repo: the `pq-migrate` skill that finds classical cryptography and reports it per technology, the files that drive its sweep, and the read-only pi harness that runs it safely.

## Workflow

1. Run `git ls-files | grep -v '^.claude/skills/pq-migrate/cookbook/'` and `ls .claude/skills/pq-migrate/cookbook | wc -l` using the Bash tool
2. Read `README.md` using the Read tool
3. Read `.claude/skills/pq-migrate/SKILL.md` using the Read tool
4. Read the header comments (the lines starting with `#`) of `.claude/skills/pq-migrate/signals.tsv` and the first 20 lines of `.claude/skills/pq-migrate/scripts/detect.sh` using the Read tool
5. Read `.claude/skills/pq-migrate/cookbook/openssl.md` (it holds the endpoint and client checks every cookbook uses) and one service cookbook, `.claude/skills/pq-migrate/cookbook/github.md`, using the Read tool
6. Read `harness_engineering/read-only-tool-classifier/README.md`, `justfile` and `just/pi/mod.just` using the Read tool
7. Summarize your understanding of the project: purpose, the sweep flow (device check, script pass, agent pass, checks, scorecard, report), how signals.tsv, detect.sh and the cookbooks connect, the proof rules, the read-only harness, and the key files and entry points
