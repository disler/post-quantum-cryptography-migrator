gate := "harness_engineering/read-only-tool-classifier"

# List pi commands
[default]
[no-cd]
default:
    @just --list pi

# Pi agent with the read-only gate on
[no-cd]
[positional-arguments]
in-loop *ARGS:
    pi -e {{gate}}/read-only-tool-classifier.ts --skill .claude/skills/pq-migrate --read-only-classifier "$@"

# Offline tests for the read-only gate
[no-cd]
check:
    node --test {{gate}}/tests/read-only-tool-classifier.test.ts
