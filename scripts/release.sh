#!/usr/bin/env bash
# Mantém um único release (tag "latest") com o userscript pronto para instalar,
# substituindo o arquivo a cada nova versão.
set -euo pipefail
NOTE="${1:-Nova versão do userscript.}"
: "${VERSION:?VERSION não definido}"
: "${FILE:?FILE não definido}"
[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+)*$ ]] || { echo "Versão inválida: $VERSION" >&2; exit 1; }
[[ -s "$FILE" ]] || { echo "Arquivo não encontrado: $FILE" >&2; exit 1; }
head -c 16 "$FILE" | grep -q '^// ==UserScript' || { echo "$FILE não é um userscript" >&2; exit 1; }
REPO="${GITHUB_REPOSITORY:?}"
TAG="latest"
ASSET_NAME="$(basename "$FILE")"
ASSET="https://github.com/${REPO}/releases/download/${TAG}/${ASSET_NAME}"
ASSETS=("$FILE")
[[ -s THIRD_PARTY_NOTICES ]] && ASSETS+=("THIRD_PARTY_NOTICES")
NOTES_FILE="$(mktemp)"
trap 'rm -f "$NOTES_FILE"' EXIT
cat > "$NOTES_FILE" <<NOTES
${NOTE}

**Instalar ou atualizar:** abra o link abaixo com o Tampermonkey, Violentmonkey ou Greasemonkey instalado e confirme a instalação.

${ASSET}

Versão atual: ${VERSION}
NOTES
if gh release view "$TAG" --repo "$REPO" >/dev/null 2>&1; then
  gh release upload "$TAG" "${ASSETS[@]}" --repo "$REPO" --clobber
  gh release edit "$TAG" --repo "$REPO" --title "Instagram Unfollowers" --notes-file "$NOTES_FILE" --latest
  # Move a tag para o commit atual (se falhar, o arquivo do release já foi trocado).
  if [[ -n "${GITHUB_SHA:-}" ]]; then
    gh api -X PATCH "repos/${REPO}/git/refs/tags/${TAG}" -f sha="$GITHUB_SHA" -F force=true >/dev/null 2>&1 || echo "Aviso: não consegui mover a tag ${TAG}."
  fi
else
  gh release create "$TAG" "${ASSETS[@]}" --repo "$REPO" --title "Instagram Unfollowers" --notes-file "$NOTES_FILE" --target "${GITHUB_SHA:-main}" --latest
fi
echo "Release ${TAG} atualizado para ${VERSION}: ${ASSET}"
