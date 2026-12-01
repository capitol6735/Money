export type LedgerType =
  | 'initial_balance' | 'reward' | 'purchase' | 'sale' | 'transfer'
  | 'consume' | 'acquisition' | 'level_up' | 'debt_payment'
  | 'start_bonus' | 'skill_use' | 'cash_only_trade' | 'adjustment';

export interface LedgerEntry {
  id: string;
  seq: number;
  operationId: string;
  type: LedgerType;
  createdAt: string; // ISO 8601 (UTC)
  memo: string;
  amount: number; // 増:+ 減:- なし:0
  itemId: string | null;
  itemName: string; // アイテムなしは空文字
  quantity: number;
  counterparty: string; // なしは空文字
}