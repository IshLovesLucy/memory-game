import { shuffle } from './index';

describe('shuffle', () => {
  it('returns array of same length', () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle(input);
    expect(result).toHaveLength(5);
  });

  it('does not modify original array', () => {
    const input = [1, 2, 3];
    const original = [...input];
    shuffle(input);
    expect(input).toEqual(original);
  });

  it('contains all original elements', () => {
    const input = ['a', 'b', 'c'];
    const result = shuffle(input);
    expect(result.sort()).toEqual(['a', 'b', 'c']);
  });

  it('handles empty array', () => {
    expect(shuffle([])).toEqual([]);
  });
});
