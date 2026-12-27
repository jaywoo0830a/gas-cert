# gas-cert

## 가스기능사 과학 문제집 · 이틀 과정

매일 순공부 4시간을 기준으로 구성한 9단원 합본이다. 풀이 예제 45개, 주관식 45개, 그림 15개와 별도 모범 답안·채점표가 들어 있다. 먼저 [학습표](./chapters/00.md)를 읽고 렌더링한 `dist/Gas-2days.md`에서 공부한다.

- 첫째 날　[기화장치](./LPG.md) → [정압기](./chapters/02.md) → [배관](./chapters/03.md) → [배관 매설](./chapters/04.md)
- 둘째 날　[강판](./chapters/05.md) → [가스 용기와 탱크](./chapters/06.md) → [압축기](./chapters/07.md) → [펌프](./chapters/08.md) → [원심펌프](./chapters/09.md)

## Docker Compose로 렌더링하기

Docker Desktop 또는 Docker Engine과 Compose를 실행한 뒤 프로젝트 루트에서 다음 명령을 실행한다. 호스트에 Node.js와 npm을 따로 설치할 필요가 없다.

```sh
./script/render.sh
```

첫 실행에는 인터넷 연결이 필요하다. Docker가 Node.js 24 환경을 준비하고 `npm ci`로 [Logos 0.5.1](https://github.com/jaywoo0830a/logos/commit/616104e0b7490954b01c5d080c42e9e760ca9a18)과 의존성을 설치한다. 이후 원고와 그림만 바꾸면 Docker 빌드 캐시를 재사용한다.

| 생성 경로 | 용도 |
|---|---|
| `dist/Gas-2days.md` | 이틀 과정 합본. SVG 상대 경로를 사용한다. |
| `dist/Gas-2days.inline.md` | 그림을 내장한 이틀 과정 합본. |
| `dist/LPG.md` | 기화장치 단독본. 상대 경로로 SVG를 연결한 마크다운. 이동할 때는 `figures/` 폴더도 함께 옮긴다. |
| `dist/figures/*.svg` | 각 그림의 벡터 파일 |
| `dist/LPG.inline.md` | 그림을 내장한 단일 마크다운. 내장 이미지를 지원하는 뷰어에서 연다. |

두 책의 그림 내장본만 갱신하려면 `./script/render.sh --inline`을 사용한다. 두 형식 모두 수식은 KaTeX 문법으로 유지한다. 원고와 그림 선언은 읽기 전용으로 연결하며 결과물은 `dist/`에만 쓴다.

## 원고와 그림 수정하기

- [book.mjs](./scripts/book.mjs)가 원고를 묶는다. [chapters](./chapters)의 02~09 원고는 `<!-- answers -->` 뒤에 해설을 쓰면 합본 뒤쪽으로 모인다. 기화장치는 기존 07 모범 답안 표제와 그림 참조 위치를 유지한다.
- [LPG.md](./LPG.md)는 원본이다. 렌더링 전에는 그림 대신 참조 이름이 남아 있다.
- [figures](./figures)의 파일 하나가 그림 하나를 정의한다. 예를 들어 `[fig2]: logos:heating-curve`는 [heating-curve.mjs](./figures/heating-curve.mjs)를 불러온다.
- [Logos clean-code 예제](https://github.com/jaywoo0830a/logos/tree/dev/examples/clean-code)처럼 각 파일의 기본 내보내기 함수는 `kit.plot2d(...).add(...)`로 만든 장면을 반환한다. 저장과 마크다운 치환은 렌더러가 담당한다.
- [style.mjs](./scripts/style.mjs)는 색상과 반복되는 라벨·막대·제목을 Logos 도형으로 제공한다. [증기압 곡선](./figures/vapor-pressure.mjs)은 온도와 절대압을 직접 좌표로 사용하고, [기화기](./figures/vaporizer.mjs)는 관의 굴곡을 베지에 곡선으로 표현한다.
- [render.mjs](./scripts/render.mjs)는 원고에 참조한 그림을 생성하고 복사본에서만 경로를 치환한다. 수정 후 명령을 다시 실행한다. `dist/`와 `node_modules/`는 Git에서 제외한다.

새 그림을 추가하려면 기존 선언 파일을 복사해 `figures/my-figure.mjs`로 저장하고 본문과 문서 끝에 아래처럼 참조를 추가한다. 파일 이름에는 영문 소문자, 숫자, 하이픈을 사용한다.

```md
![그림 설명][fig8]

[fig8]: logos:my-figure
```
