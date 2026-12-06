// 스토리에서만 쓰는 vite 기능(?raw 글자 불러오기, import.meta.glob)의 타입 — vite/client 전체는 Next 이미지 타입과 겹쳐서 필요한 것만 둔다

declare module '*.css?raw' {
  const content: string;
  export default content;
}

interface ImportMeta {
  glob<T = unknown>(
    pattern: string | readonly string[],
    options: { query: '?raw'; import: 'default'; eager: true },
  ): Record<string, T>;
}
