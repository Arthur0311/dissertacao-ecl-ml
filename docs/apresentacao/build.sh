#!/usr/bin/env bash
# Monta a apresentação a partir de conteudo/, referencias.bib e modelo/ (ver build.py).
# Uso: bash docs/apresentacao/build.sh [saída.html]
set -e
for PY in python3 python py; do
  # o python3 do Windows pode ser só o atalho da Microsoft Store: confere se roda de fato
  if command -v "$PY" >/dev/null 2>&1 && "$PY" -c "import sys" >/dev/null 2>&1; then
    exec "$PY" "$(dirname "$0")/build.py" "$@"
  fi
done
echo "erro: Python não encontrado (python3, python ou py)" >&2
exit 1
