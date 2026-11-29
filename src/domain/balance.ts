export function calcBalance(ledger: {amount: number}[]): number{
    return ledger.reduce((sum,entry)=>sum + entry.amount,0)
}