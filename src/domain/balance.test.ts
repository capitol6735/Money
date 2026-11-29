import { describe, it, expect } from 'vitest';
import { calcBalance } from './balance';

describe('calcBalance', () => {
  it('空の履歴なら0', () => {
    expect(calcBalance([])).toBe(0);
  });

  it('+1000の履歴と-500の履歴', () => {
    expect(calcBalance([{amount: 1000},{amount: -500}])).toBe(500);
  });

  it('-200だけの履歴', () => {
    expect(calcBalance([{amount: -200}])).toBe(-200);
  });
});