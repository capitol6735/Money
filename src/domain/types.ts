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

export interface Item {
  id: string; name: string; category: string;
  listPrice: number | null; memo: string; createdAt: string;
}

export interface Character {
  name: string; startingCL: number; currentCL: number;
  wealthy: boolean; debtHellCount: 0 | 1 | 2; merchantEnabled: boolean;
  worldTraderSLv: 0 | 1 | 2 | 3;
}

export interface Settings { saleRatePercent: number | null }

export interface DomainData {
  character: Character | null;
  settings: Settings;
  items: Item[];
  ledger: LedgerEntry[];
}

export interface PersistedState {
  schemaVersion: 1;
  revision: number;
  nextSeq: number;
  data: DomainData;
  // undoStack: Operation[]; // タスク5（ChangeSet）で足す
  // redoStack: Operation[];
}