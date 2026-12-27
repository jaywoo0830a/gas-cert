# gas-cert

## 가스기능사 과학 문제집 · 이틀 과정

하루 4시간씩 공부하는 9개 장이다. 각 장에는 풀이 예제 5개와 주관식 연습문제 5개가 있다. [해답과 채점 기준](./chapters/solutions/)은 장별로 따로 수록했다. [학습표](./chapters/00.md)에서 시작한다.

- 첫째 날　[기화장치](./chapters/01.md) → [정압기](./chapters/02.md) → [배관](./chapters/03.md) → [배관 매설](./chapters/04.md)
- 둘째 날　[강판](./chapters/05.md) → [가스 용기와 탱크](./chapters/06.md) → [압축기](./chapters/07.md) → [펌프](./chapters/08.md) → [원심펌프](./chapters/09.md)

## 바탕화면에 교재 ZIP 저장하기

Docker Desktop 또는 Docker Engine과 Compose를 실행하고 프로젝트 루트에서 아래 명령을 실행한다.

```sh
./script/zip.sh
```

매번 최신 원고를 렌더링하고 압축 파일을 검사한 뒤 `~/Desktop/gas-cert-YYYYMMDD-HHMMSS.zip`에 저장한다. macOS의 `zip`과 `unzip`을 사용한다. 이전 ZIP은 유지한다.

압축을 모두 풀고 **00.md**를 열면 각 장과 복습지로 이동할 수 있다. ZIP에는 본문과 복습 자료 12개, 해답 파일 9개와 `figures/`의 SVG 15개가 들어 있다. 그림을 보려면 폴더 구조를 유지하고, 수식은 KaTeX를 지원하는 뷰어에서 읽는다.

## 로컬에서 렌더링하기

```sh
./script/render.sh
```

첫 실행에는 인터넷 연결이 필요하다. Docker가 Node.js 24 환경을 준비하고 `npm ci`로 [Logos 0.5.1](https://github.com/jaywoo0830a/logos/commit/616104e0b7490954b01c5d080c42e9e760ca9a18)과 의존성을 설치한다. 이후 원고와 그림만 바꾸면 Docker 빌드 캐시를 재사용한다.

| 생성 경로 | 내용 |
|---|---|
| `dist/00.md` | 이틀 학습표와 목차 |
| `dist/01.md` ~ `dist/09.md` | 장별 본문·예제·연습문제 |
| `dist/solutions/01.md` ~ `dist/solutions/09.md` | 장별 해답·채점 기준 |
| `dist/review1.md`, `dist/review2.md` | 첫날·둘째 날 복습 및 오답 기록 |
| `dist/figures/` | 본문에서 참조하는 SVG |
| `dist/inline/` | 각 파일에 그림을 내장한 별도 사본. ZIP에서는 제외한다. |

그림 내장본만 갱신하려면 `./script/render.sh --inline`을 실행한다.

## 원고와 그림 수정하기

- [chapters](./chapters)의 두 자리 번호 원고 또는 `review숫자.md` 파일을 수정한다. 해답 원고는 `chapters/solutions/`에 같은 파일명으로 둔다. 새 장은 학습표와 앞뒤 이동 링크에도 추가한다.
- [figures](./figures)의 파일 하나가 그림 하나를 정의한다. 예를 들어 `[fig2]: logos:heating-curve`는 [heating-curve.mjs](./figures/heating-curve.mjs)를 불러온다.
- [Logos clean-code 예제](https://github.com/jaywoo0830a/logos/tree/dev/examples/clean-code)처럼 각 파일의 기본 내보내기 함수는 `kit.plot2d(...).add(...)`로 만든 장면을 반환한다. 저장과 마크다운 치환은 렌더러가 담당한다.
- [style.mjs](./scripts/style.mjs)는 색상과 반복되는 라벨·막대·제목을 Logos 도형으로 제공한다. [증기압 곡선](./figures/vapor-pressure.mjs)은 온도와 절대압을 직접 좌표로 사용하고, [기화기](./figures/vaporizer.mjs)는 관의 굴곡을 베지에 곡선으로 표현한다.
- [render.mjs](./scripts/render.mjs)는 원고에 참조한 그림을 생성하고 복사본에서만 경로를 치환한다. 수정 후 명령을 다시 실행한다. `dist/`와 `node_modules/`는 Git에서 제외한다.

새 그림을 추가하려면 기존 선언 파일을 복사해 `figures/my-figure.mjs`로 저장하고 본문과 문서 끝에 아래처럼 참조를 추가한다. 파일 이름에는 영문 소문자, 숫자, 하이픈을 사용한다.

```md
![그림 설명][fig8]

[fig8]: logos:my-figure
```
