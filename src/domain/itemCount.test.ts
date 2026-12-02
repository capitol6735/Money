import { describe, it, expect } from 'vitest';
import type { LedgerEntry } from './types';
import {calcItemCount} from './itemCount';

describe("",()=>{
    it("空の台帳",()=>{const entries: LedgerEntry[] = [];
    expect(calcItemCount(entries,"potion")).toBe(0);
    })

    it("ポーション購入 +2、ポーション消費 −1 → ポーションは 1",()=>{const entries: LedgerEntry[] = [{
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"potion" , itemName: '', quantity: 1, counterparty: '',
    },
    {
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"potion" , itemName: '', quantity: 1, counterparty: '',
    },
    {
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"potion" , itemName: '', quantity: -1, counterparty: '',
    },
    ];
    expect(calcItemCount(entries,"potion")).toBe(1);
    })

    it("剣しかない台帳でポーションを数える → 0",()=>{const entries: LedgerEntry[] = [{
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"sword" , itemName: '', quantity: 1, counterparty: '',
    },
    {
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"sword" , itemName: '', quantity: 1, counterparty: '',
    },
    {
    id: 'a', seq: 1, operationId: 'op1', type: 'reward',
    createdAt: '2026-12-01T00:00:00.000Z', memo: '',
    amount: 1000, itemId:"sword" , itemName: '', quantity: 1, counterparty: '',
    },
    ];
    expect(calcItemCount(entries,"potion")).toBe(0);
    })
})