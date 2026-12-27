#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ "$#" -ne 0 ]; then
  echo "사용법: ./script/zip.sh" >&2
  exit 2
fi
for tool in zip unzip; do
  command -v "$tool" >/dev/null || { echo "$tool 명령이 필요합니다." >&2; exit 1; }
done

desktop="$HOME/Desktop"
mkdir -p "$desktop"
./script/render.sh
# 같은 초에 두 번 실행해도 앞선 ZIP을 덮어쓰지 않는다.
tmp=$(mktemp -d "$desktop/.gas-cert.XXXXXXXX")
trap 'rm -f "$tmp/book.zip"; rmdir "$tmp"' EXIT
trap 'exit 1' HUP INT TERM
(
  cd dist
  zip -q -X "$tmp/book.zip" -@ < .zip-files
)
unzip -tq "$tmp/book.zip" >/dev/null
name="$desktop/gas-cert-$(date +%Y%m%d-%H%M%S)"
file="$name.zip"
n=0
while [ -e "$file" ]; do
  n=$((n+1))
  file="$name-$n.zip"
done
mv -n "$tmp/book.zip" "$file"
[ ! -e "$tmp/book.zip" ] || { echo "ZIP 저장 실패" >&2; exit 1; }
printf '저장 완료  %s\n' "$file"
