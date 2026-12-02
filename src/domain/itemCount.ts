import type { LedgerEntry } from './types';

export function calcItemCount(ledger: LedgerEntry[], itemId: string): number {
    return ledger.reduce((sum,entry)=>{
        if(entry.itemId !== itemId)return sum;
        return sum + entry.quantity;
        }, 0)
}