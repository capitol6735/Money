import { describe, it, expect } from 'vitest';
import {toJSON, fromJSON } from './storage';

describe('storage',()=>{
    it( '往復する' , ()=>{
        expect(fromJSON(toJSON({count:3}))).toEqual({count:3})
    })
    it( '何もないとき' , ()=>{
        expect(fromJSON(null)).toBe(null)
    })
    it( '壊れたJSON' , ()=>{
        expect(fromJSON('縺ｬ繧?')).toBe(null)
    })
})