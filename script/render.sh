#!/bin/sh
set -eu
cd "$(dirname "$0")/.."

case "${1:-}" in
  "") set -- --all ;;
  --inline|--all) ;;
  *) echo "사용법: ./script/render.sh [--inline|--all]" >&2; exit 2 ;;
esac
if [ "$#" -ne 1 ]; then
  echo "사용법: ./script/render.sh [--inline|--all]" >&2
  exit 2
fi

if docker compose version >/dev/null 2>&1; then
  set -- docker compose -f docker-compose.yml run --rm --build -T render "$@"
elif command -v docker-compose >/dev/null 2>&1; then
  set -- docker-compose -f docker-compose.yml run --rm --build -T render "$@"
else
  echo "Docker Compose를 설치한 뒤 다시 실행하세요." >&2
  exit 1
fi

mkdir -p dist
export RENDER_UID="$(id -u)" RENDER_GID="$(id -g)"
exec "$@"
