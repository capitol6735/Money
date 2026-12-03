import { describe, it, expect } from 'vitest';
import {validateAmount} from './validate';


describe('calcBalance', () => {
  it('', () => {
    expect(validateAmount("")).toEqual(['金額を入力してください']);
  });
  it('abc', () => {
    expect(validateAmount("abc")).toEqual(['整数で入力してください']);
  });
  it('1.5', () => {
    expect(validateAmount("1.5")).toEqual(['整数で入力してください']);
  });
  it('0', () => {
    expect(validateAmount("0")).toEqual(['0は入力できません']);
  });
  it('1000000000', () => {
    expect(validateAmount("1000000000")).toEqual(['9桁以内で入力してください']);
  });
  it('500', () => {
    expect(validateAmount("500")).toEqual([]);
  });
  it('999999999', () => {
    expect(validateAmount("999999999")).toEqual([]);
  });
});