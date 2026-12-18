#!/usr/bin/env bash
set -euo pipefail
mkdir -p public/docs/generated-documents
for scan in public/docs/scanned-documents/*.pdf; do
  name=$(basename "$scan" .pdf)
  pandoc "src/content/docs/$name.md" -f gfm+yaml_metadata_block --lua-filter=exclude-section.lua \
    --toc -H pdf.tex -o "public/docs/generated-documents/$name.pdf"
done
