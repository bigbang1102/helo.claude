#!/bin/bash
# Claude Code statusline: model | current dir | git branch | context % used
input=$(cat)

model=$(echo "$input" | jq -r '.model.display_name')
dir=$(echo "$input" | jq -r '.workspace.current_dir // .cwd')
used=$(echo "$input" | jq -r '.context_window.used_percentage // empty')

dirname=$(basename "$dir")

branch=""
if git -C "$dir" --no-optional-locks rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  branch=$(git -C "$dir" --no-optional-locks branch --show-current 2>/dev/null)
fi

# ANSI colors (will render dimmed by the terminal)
CYAN='\033[36m'
YELLOW='\033[33m'
GREEN='\033[32m'
MAGENTA='\033[35m'
RESET='\033[0m'

out=$(printf "${CYAN}%s${RESET}" "$model")
out="$out $(printf "${YELLOW}%s${RESET}" "$dirname")"
if [ -n "$branch" ]; then
  out="$out $(printf "${GREEN}(%s)${RESET}" "$branch")"
fi
if [ -n "$used" ]; then
  out="$out $(printf "${MAGENTA}%.0f%% ctx${RESET}" "$used")"
fi

printf "%s" "$out"
