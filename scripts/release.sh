#!/usr/bin/env bash
# Cria (ou atualiza) o release da versão com o userscript pronto para instalar.
set -euo pipefail
NOTE="${1:-Nova versão do userscript.}"
: "${VERSION:?VERSION não definido}"
: "${FILE:?FILE não definido}"
[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+)*$ ]] || { echo "Versão inválida: $VERSION" >&2; exit 1; }
[[ -s "$FILE" ]] || { echo "Arquivo não encontrado: $FILE" >&2; exit 1; }
head -c 16 "$FILE" | grep -q '^// ==UserScript' || { echo "$FILE não é um userscript" >&2; exit 1; }
REPO="${GITHUB_REPOSITORY:?}"
TAG="v${VERSION}"
ASSET="https://github.com/${REPO}/releases/latest/download/$(basename "$FILE")"
ASSETS=("$FILE")
[[ -s THIRD_PARTY_NOTICES ]] && ASSETS+=("THIRD_PARTY_NOTICES")
NOTES_FILE="$(mktemp)"
cat > "$NOTES_FILE" <<NOTES
${NOTE}

**Instalar ou atualizar:** abra o link abaixo com o Tampermonkey, Violentmonkey ou Greasemonkey instalado e confirme a instalação.

${ASSET}

Versão: ${VERSION}
NOTES
if gh release view "$TAG" --repo "$REPO" >/dev/null 2>&1; then
  gh release upload "$TAG" "${ASSETS[@]}" --repo "$REPO" --clobber
  gh release edit "$TAG" --repo "$REPO" --notes-file "$NOTES_FILE" --latest
else
  gh release create "$TAG" "${ASSETS[@]}" --repo "$REPO" --title "v${VERSION}" --notes-file "$NOTES_FILE" --target "${GITHUB_SHA:-main}" --latest
fi
rm -f "$NOTES_FILE"
echo "Release ${TAG} pronto: ${ASSET}"
