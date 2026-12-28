#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if [ "$#" -ne 0 ]; then
  echo "사용법: ./script/zip.sh" >&2
  exit 2
fi
if ! command -v python3 >/dev/null 2>&1; then
  echo "한글 파일명으로 ZIP을 만들려면 Python 3가 필요합니다." >&2
  exit 1
fi

./script/render.sh
# 한글 경로에 ZIP의 UTF-8 플래그를 기록한다. 별도 패키지는 필요 없다.
python3 - <<'PY'
import os
from datetime import datetime
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED

desktop = Path.home() / "Desktop"
desktop.mkdir(exist_ok=True)
root = Path("dist")
files = (root / ".zip-files").read_text(encoding="utf-8").splitlines()
with TemporaryDirectory(prefix=".gas-cert.", dir=desktop) as tmp:
    archive = Path(tmp) / "book.zip"
    with ZipFile(archive, "w", compression=ZIP_DEFLATED) as book:
        for file in files:
            if Path(file).is_absolute() or ".." in Path(file).parts:
                raise ValueError(file)
            book.write(root / file, file)
    with ZipFile(archive) as book:
        if book.namelist() != files or book.testzip() is not None:
            raise SystemExit("ZIP 검증 실패")
    # 완성된 파일만 공개하고 이전 ZIP은 덮어쓰지 않는다.
    name = datetime.now().strftime("gas-cert-%Y%m%d-%H%M%S")
    i = 0
    while True:
        dest = desktop / (name + (f"-{i}" if i else "") + ".zip")
        try:
            os.link(archive, dest)
            break
        except FileExistsError:
            i += 1
    print("저장 완료 ", dest)
PY
