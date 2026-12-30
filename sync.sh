#!/bin/sh
# Copies the latest files from the Claude project folder into this repository.
# Then check "git status", commit and push. Usage: sh sync.sh
set -e
P=/mnt/project-files; cd "$(dirname "$0")"
for d in app assistant sdd; do
  [ -d "$P/$d/" ] || { echo "missing $P/$d"; exit 1; }
  rm -rf "./$d"; cp -r "$P/$d" "./$d"
done
rm -rf app/dist app/node_modules
