export const AMOUNT_MAX = 999_999_999;

export function validateAmount(raw: string): string[] {
  const t = raw.trim();
  if (t === '') return ['金額を入力してください'];
  if (!/^\d+$/.test(t)) return ['整数で入力してください'];
  const n = Number(t);
  if (n === 0) return ['0は入力できません'];
  if (n > AMOUNT_MAX) return ['9桁以内で入力してください'];
  return [];
}