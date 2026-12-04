#!/usr/bin/env bash
# Pull-based deploy: if origin/main has moved past the last deployed commit,
# fast-forward and rebuild the containers. Run by carterhaney-deploy.timer.
set -euo pipefail

REPO_DIR="${REPO_DIR:-$HOME/carterhaney.dev}"
BRANCH="${BRANCH:-main}"
STATE_FILE="$REPO_DIR/.git/deployed-commit"

# Never run two deploys at once.
exec 9>"${XDG_RUNTIME_DIR:-/tmp}/carterhaney-deploy.lock"
flock -n 9 || exit 0

cd "$REPO_DIR"
git fetch --quiet origin "$BRANCH"

REMOTE=$(git rev-parse "origin/$BRANCH")
DEPLOYED=$(cat "$STATE_FILE" 2>/dev/null || true)
[ "$REMOTE" = "$DEPLOYED" ] && exit 0

echo "Deploying ${DEPLOYED:-<none>} -> $REMOTE"
git merge --ff-only --quiet "origin/$BRANCH"
docker compose up -d --build
docker image prune -f >/dev/null

# Only recorded after a successful build, so a failed build is retried next run.
echo "$REMOTE" > "$STATE_FILE"
echo "Deployed $(git log -1 --oneline)"
