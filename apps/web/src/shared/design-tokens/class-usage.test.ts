// 코드에서 유틸리티 클래스가 몇 번 쓰였는지 세는 규칙의 계약 테스트
import { describe, expect, it } from 'vitest';

import { countClassUsage } from './class-usage';

describe('countClassUsage', () => {
  it('여러 파일에 걸쳐 클래스마다 쓰인 횟수를 센다', () => {
    const sources = [
      '<p className="text-13 text-muted">a</p><b className="text-13">b</b>',
      '<p className="text-sm font-bold">c</p>',
    ];

    const usage = countClassUsage(sources, ['text-13', 'text-sm', 'text-9']);

    expect(usage).toEqual({ 'text-13': 2, 'text-sm': 1, 'text-9': 0 });
  });

  it('이름이 앞부분만 같은 다른 클래스는 세지 않는다', () => {
    const usage = countClassUsage(
      ['<p className="text-13 text-1x text-sm-foreground">'],
      ['text-1', 'text-sm'],
    );

    expect(usage).toEqual({ 'text-1': 0, 'text-sm': 0 });
  });

  it.each([
    { label: '반응형·상태 접두사', source: 'short:text-13 active:text-13' },
    { label: '줄 높이 꼬리', source: 'text-13/5' },
    { label: '중요 표시', source: 'text-13!' },
  ])('$label가 붙어도 센다', ({ source }) => {
    const usage = countClassUsage([source], ['text-13']);

    expect(usage['text-13']).toBe(source.split(' ').length);
  });
});
