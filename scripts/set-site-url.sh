#!/usr/bin/env bash
# Change the public web address used in canonical links, share tags, the sitemap and robots.txt.
# Usage: bash scripts/set-site-url.sh https://your-address/   (keep the trailing slash)
set -euo pipefail
OLD="https://aziseh-lang.github.io/risingroots-africa/"
NEW="${1:?Give the new address, for example https://www.example.org/}"
case "$NEW" in https://*/) ;; *) echo "Address must start with https:// and end with /" >&2; exit 1;; esac
cd "$(dirname "$0")/.."
grep -rlF "$OLD" --include='*.html' --include='*.xml' --include='*.txt' . | while read -r f; do
  sed -i.bak "s|$OLD|$NEW|g" "$f" && rm -f "$f.bak"
  echo "updated $f"
done
echo "Note: 404.html uses /risingroots-africa/ paths for GitHub Pages project sites. If you move to a custom domain at the root, change those to /."
