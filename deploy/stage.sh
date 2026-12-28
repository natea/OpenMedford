#!/usr/bin/env bash
# Stage the committed site into deploy/site/ for `wrangler deploy --config deploy/wrangler.jsonc`.
# Only committed files go up (git archive HEAD). Left out: the two Cambridge videos, repository
# housekeeping and anything secret. The git-ignored LiDAR tiles are never in the archive.
set -euo pipefail
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
out=deploy/site
rm -rf "$out"
mkdir -p "$out"
git archive HEAD | tar -x -C "$out"
rm -rf "$out"/.github "$out"/.gitignore "$out"/.gitattributes "$out"/.claude "$out"/deploy
rm -f "$out"/.env* "$out"/film/open-cambridge-v18.mp4 "$out"/tour/watch.mp4 "$out"/medford/how-it-was-made/film.mp4 "$out"/medford/how-it-was-made/film-poster.jpg
cat > "$out"/_redirects <<'EOF'
/ /medford/ 302
/specs /medford/specs/ 301
/specs/ /medford/specs/ 301
/how-it-was-made /medford/how-it-was-made/ 301
/how-it-was-made/ /medford/how-it-was-made/ 301
/contact /medford/contact/ 301
/contact/ /medford/contact/ 301
/qa /medford/qa/ 301
/qa/ /medford/qa/ 301
EOF
# The Worker bundles marked (deploy/markdown.js) to render .md files as pages.
npm ci --prefix deploy --ignore-scripts --no-audit --no-fund --silent
printf 'Staged %s files (%s) from %s\n' "$(find "$out" -type f | wc -l | tr -d ' ')" "$(du -sh "$out" | cut -f1)" "$(git rev-parse --short HEAD)"
