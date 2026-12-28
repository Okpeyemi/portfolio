#!/usr/bin/env bash
# Refait le PDF du CV à partir de cv/cv.html, et le range là où le site le
# propose au téléchargement. À lancer depuis la racine du projet :
#   bash cv/build.sh
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../public/cv-maqsoud-tawaliou.pdf"

chrome="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
if [ -z "$chrome" ]; then
  echo "Chrome ou Chromium est nécessaire pour produire le PDF." >&2
  exit 1
fi

"$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=4000 \
  --print-to-pdf="$out" "file://$here/cv.html" >/dev/null 2>&1

# Le CV doit tenir sur une page : on le vérifie quand l'outil est là.
if command -v pdfinfo >/dev/null; then
  pages="$(pdfinfo "$out" | awk '/^Pages:/ {print $2}')"
  if [ "$pages" != "1" ]; then
    echo "Attention : le CV fait $pages pages. Raccourcir le texte de cv.html." >&2
    exit 1
  fi
fi

echo "CV écrit : $out"
