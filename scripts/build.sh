#!/usr/bin/env bash
# Builds store-ready packages into dist/:
#   dist/flatpark-install-button-<version>-chrome.zip   (Chrome Web Store)
#   dist/flatpark-install-button-<version>-firefox.zip  (addons.mozilla.org)
#   dist/flatpark-install-button-<version>-source.zip   (source archive, optional for AMO)
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/src"
dist="$root/dist"
name="flatpark-install-button"
version="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$src/manifest.json")"

rm -rf "$dist"
mkdir -p "$dist/chrome" "$dist/firefox"

# Firefox: manifest as-is (it needs browser_specific_settings.gecko).
cp -r "$src/." "$dist/firefox/"

# Chrome: same files, without the Firefox-only key (Chrome warns about unknown keys).
cp -r "$src/." "$dist/chrome/"
python3 - "$dist/chrome/manifest.json" <<'EOF'
import json, sys
p = sys.argv[1]
m = json.load(open(p))
m.pop("browser_specific_settings", None)
with open(p, "w") as f:
    json.dump(m, f, indent=2, ensure_ascii=False)
    f.write("\n")
EOF

for target in chrome firefox; do
  (cd "$dist/$target" && zip -qrX "$dist/$name-$version-$target.zip" .)
done

(cd "$root" && git archive --format=zip -o "$dist/$name-$version-source.zip" HEAD)

ls -l "$dist"/*.zip
