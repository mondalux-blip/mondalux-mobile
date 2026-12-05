#!/usr/bin/env bash
# Runs a command; on failure, posts the last lines of output as a GitHub annotation.
LOG=$(mktemp); bash -c "$*" >"$LOG" 2>&1; CODE=$?
cat "$LOG"
if [ $CODE -ne 0 ]; then
  MSG=$(grep -iE "error|fail|what went wrong|exception|unable" "$LOG" | tail -25; echo '--- tail ---'; tail -25 "$LOG")
  MSG=${MSG//'%'/'%25'}; MSG=${MSG//$'\r'/}; MSG=${MSG//$'\n'/'%0A'}
  echo "::error title=Step failed ($CODE)::${MSG:0:6000}"
fi
exit $CODE
