import { describe, it, expect } from 'vitest';
import { calcBalance } from './balance';
import type { LedgerEntry } from './types';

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

  it('本物の型の台帳でも計算できる', () => {
  const entry: LedgerEntry = {
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId: null, itemName: '', quantity: 0, counterparty: '',
    };
  expect(calcBalance([entry])).toBe(1000);
  });
});