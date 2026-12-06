// 코드에서 유틸리티 클래스가 몇 번 쓰였는지 센다 — 토큰 페이지가 많이 쓰는 단계를 표시할 때 쓴다

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 앞은 공백·따옴표·접두사(:) 뒤에서 시작하고, 뒤는 이름 글자(영숫자·-)가 더 이어지지 않아야 같은 클래스다
const classPattern = (className: string) =>
  new RegExp(`(?<![\\w-])${escapeRegExp(className)}(?![\\w-])`, 'g');

export const countClassUsage = (
  sources: readonly string[],
  classNames: readonly string[],
): Record<string, number> =>
  Object.fromEntries(
    classNames.map((className) => {
      const pattern = classPattern(className);
      const count = sources.reduce(
        (sum, source) => sum + (source.match(pattern)?.length ?? 0),
        0,
      );
      return [className, count];
    }),
  );
