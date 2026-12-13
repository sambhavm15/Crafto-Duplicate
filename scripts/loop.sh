#!/usr/bin/env bash
# Run the build loop headless: one fresh Claude Code session per task until TASKS.md is done.
# Usage: scripts/loop.sh [max_iterations]
set -euo pipefail
cd "$(dirname "$0")/.."
MAX=${1:-10}
for i in $(seq 1 "$MAX"); do
  if ! grep -q -- "- \[ \]" <(sed -n '/^## Next/,$p' TASKS.md); then
    echo "All tasks done."
    exit 0
  fi
  echo "=== Loop iteration $i ==="
  out=$(claude -p "$(cat LOOP_PROMPT.md)" --permission-mode acceptEdits --allowedTools "Bash(npm *) Bash(npx *) Bash(git *) Bash(node *) Read Edit Write Glob Grep" 2>&1 | tee /dev/stderr)
  if grep -q "ALL TASKS DONE" <<<"$out"; then
    exit 0
  fi
done
echo "Stopped after $MAX iterations."
