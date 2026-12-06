# 스토리북

공용 UI 컴포넌트(`apps/web/src/shared/ui`)를 화면에 들어가지 않고 확인하는 곳이다. 디자이너·기획자도 읽을 수 있게 문서는 한국어로 쓴다.

## 실행

```bash
pnpm storybook         # 개발 서버 localhost:6006
pnpm build-storybook   # 정적 빌드 (apps/web/storybook-static, 커밋하지 않음)
```

일반 `pnpm build`와 CI에는 들어가지 않는다.

## 화면 설정

- 앱과 같은 `globals.css`(Pretendard, 색 토큰)와 문구(next-intl)가 깔려 있다.
- 툴바에서 언어(한국어/日本語)와 폰 크기(375, 320 SE, 430)를 바꿀 수 있다. 기본은 한국어, 375px다.

## 디자인 토큰 (Foundations)

사이드바 맨 위 Foundations에 색(Colors), 글자 크기(Typography), 둥글기(Radius) 페이지가 있다. 값은 `globals.css`의 `@theme` 블록에서 바로 읽으므로, 토큰을 바꾸면 페이지도 같이 바뀐다. 따로 고칠 것은 없다.

- 읽는 규칙과 쓰임 세기는 `apps/web/src/shared/design-tokens/`의 순수 함수와 테스트가 맡는다.
- 새 토큰 갈래(예: 여백)를 더하면 `theme-tokens.ts`에 갈래를 더하고 페이지를 하나 만든다.

## 스토리 쓰는 법

컴포넌트 옆에 `X.stories.tsx`를 둔다. 문서 구성은 당근 시드·토스 TDS를 따른다.

1. **title** — `Components/묶음/컴포넌트명`. 묶음은 Actions, Overlays, Feedback, Navigation, Progress, Media, Layout 중 하나.
2. **component 설명**(`parameters.docs.description.component`) — 순서대로 쓴다.
   - 한 줄 소개: 무엇인지 쉬운 말로
   - `### 언제 쓰나요`
   - `### 이렇게 쓰지 마세요`
   - 필요하면 `### 알아 두세요`, `### 접근성`
3. **속성 설명**(`argTypes.<이름>.description`) — 모든 속성에 한국어로. 기본값은 `table.defaultValue`로 적는다.
4. **스토리 설명** — 스토리 위에 `/** … */` 한 줄. 이 예시가 어떤 상황인지 쓴다.

문체는 해요체, 개발 용어는 풀어 쓴다("렌더링" 대신 "그려요"). 설명은 스토리 파일에만 두고 컴포넌트 코드는 건드리지 않는다.

시트·모달처럼 화면 위에 뜨는 부품은 문서 페이지에서 폰 크기 칸 안에 띄운다(`docs.story: { inline: false, height }`).

이모지를 쓰면 `emoji-coverage` 테스트가 앱에 실린 이모지인지 검사한다. `emoji-map.ts`에 있는 것만 쓴다.
