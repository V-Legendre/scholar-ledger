#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
repo=V-Legendre/scholar-ledger
archive=scholar-ledger.tar.gz
export GH_HOST=github.com
export COPYFILE_DISABLE=1

if [[ $1 == publish ]]; then
  tag=$2
  [[ $tag =~ ^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]] || {
    echo "Version attendue : vX.Y.Z" >&2
    exit 1
  }
  commit=$(git rev-parse HEAD)
  if [[ $3 != true ]]; then
    [[ -z $(git status --porcelain) ]] || { echo "Commit requis avant publication." >&2; exit 1; }
    remote=$(gh api --hostname github.com "repos/$repo/commits/main" --jq .sha)
    [[ $remote == "$commit" ]] || { echo "HEAD doit correspondre à main sur GitHub." >&2; exit 1; }
    tags=$(gh api --hostname github.com "repos/$repo/git/matching-refs/tags/$tag" --jq '.[].ref')
    releases=$(gh api --hostname github.com --paginate "repos/$repo/releases" --jq '.[].tag_name')
    if grep -Fxq "refs/tags/$tag" <<<"$tags" || grep -Fxq "$tag" <<<"$releases"; then
      echo "Tag ou release déjà utilisé : $tag" >&2
      exit 1
    fi
  fi
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
pkg=$tmp/scholar-ledger
mkdir -p "$pkg/bin" "$tmp/test" "$tmp/home"
files=(package.json package-lock.json scholar.mjs layout.html ledger.css symbols.svg README.md skills/scholar-ledger examples themes/t3code)
if [[ $1 == publish && $3 != true ]]; then
  git archive "$commit" -- "${files[@]}" | tar -xf - -C "$pkg"
else
  git ls-files -z -- "${files[@]}" | tar -cf - --null -T - | tar -xf - -C "$pkg"
fi
(
  cd "$pkg"
  npm ci --omit=dev --ignore-scripts --no-audit --no-fund
  chmod +x scholar.mjs
  ln -s ../scholar.mjs bin/scholar
)
(
  cd "$tmp"
  tar -czf "$archive" scholar-ledger
  shasum -a 256 "$archive" > SHA256SUMS
  shasum -a 256 -c SHA256SUMS
  tar -xzf "$archive" -C test --strip-components=1
  cd test
  export HOME="$tmp/home" SCHOLAR_HOME="$tmp/home/notes" SCHOLAR_LEDGER="$tmp/home/shared"
  test -s skills/scholar-ledger/SKILL.md
  bin/scholar list --json
  bin/scholar build examples/architecture.html
)
mkdir -p dist/release
mv "$tmp/$archive" "$tmp/SHA256SUMS" dist/release/
cd dist/release
echo "Archive : $PWD/$archive"
if [[ $1 == publish ]]; then
  args=(release create "$tag" --repo "$repo" --target "$commit" --title "Scholar Ledger $tag" --generate-notes "$archive" SHA256SUMS)
  if [[ $3 == true ]]; then
    printf 'Simulation, sans contrôle du dépôt distant : gh'
    printf ' %q' "${args[@]}"
    printf '\n'
  else
    gh "${args[@]}"
  fi
fi
