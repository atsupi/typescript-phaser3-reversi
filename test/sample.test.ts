// game/sample.test.ts
import { describe, it, expect } from 'vitest';

describe('Reversi smoke test', () => {
  it('基本的な計算とテスト環境が正常に動作すること', () => {
    const boardSize = 8;
    expect(boardSize * boardSize).toBe(64);
  });
});
