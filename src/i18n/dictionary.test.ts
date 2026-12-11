import { describe, expect, it } from 'vitest';
import { dictionary } from './dictionary';

describe('dictionary', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(dictionary.en).sort()).toEqual(Object.keys(dictionary.ar).sort());
  });

  it('has no empty translations', () => {
    for (const [lang, entries] of Object.entries(dictionary)) {
      for (const [key, value] of Object.entries(entries)) {
        expect(value, `${lang}.${key}`).not.toBe('');
      }
    }
  });
});
