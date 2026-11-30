#!/usr/bin/env bash
# Builds the ATS-friendly CVs (PDF + DOCX, English and Spanish) from the HTML
# sources in this folder. PDFs are copied to public/cv so the portfolio can
# serve them. Requires Google Chrome (or Chromium) and LibreOffice.
set -euo pipefail

cd "$(dirname "$0")"
OUT="out"
PUBLIC="../public/cv"
mkdir -p "$OUT" "$PUBLIC"

CHROME="$(command -v google-chrome-stable || command -v google-chrome || command -v chromium || true)"
if [[ -z "$CHROME" ]]; then
  echo "Chrome/Chromium not found" >&2
  exit 1
fi

for lang in en es; do
  upper="$(echo "$lang" | tr '[:lower:]' '[:upper:]')"
  name="Franco_Gonzalez_CV_${upper}"

  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$OUT/$name.pdf" "file://$PWD/cv.$lang.html" 2>/dev/null

  # Convert through Writer so the DOCX keeps real headings, paragraphs and lists.
  soffice --headless --infilter="HTML (StarWriter)" \
    --convert-to docx:"MS Word 2007 XML" --outdir "$OUT" "cv.$lang.html" >/dev/null
  mv "$OUT/cv.$lang.docx" "$OUT/$name.docx"

  cp "$OUT/$name.pdf" "$PUBLIC/$name.pdf"
  echo "built $name (.pdf, .docx)"
done
