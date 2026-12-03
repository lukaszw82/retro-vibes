import { describe, expect, it } from 'vitest';
import { formatTitleHash, parseTitleHash, resolveMediaUrl } from './hashRoute';

describe('hashRoute', () => {
  it('round-trips valid Title slugs via #title/<slug>', () => {
    expect(formatTitleHash('the-witcher-3')).toBe('#title/the-witcher-3');
    expect(parseTitleHash('#title/the-witcher-3')).toBe('the-witcher-3');
    expect(formatTitleHash(null)).toBe('');
  });

  it('returns null for empty or unrecognized hashes', () => {
    expect(parseTitleHash('')).toBeNull();
    expect(parseTitleHash('#')).toBeNull();
    expect(parseTitleHash('#about')).toBeNull();
    expect(parseTitleHash('#title/')).toBeNull();
    expect(parseTitleHash('#title/bad slug!')).toBeNull();
  });

  it('resolves local media paths safely for root and subpath base URLs', () => {
    expect(resolveMediaUrl('images/witcher-3/box.jpg', './')).toBe('./images/witcher-3/box.jpg');
    expect(resolveMediaUrl('/images/witcher-3/box.jpg', '/retro-vibes/')).toBe(
      '/retro-vibes/images/witcher-3/box.jpg'
    );
    expect(resolveMediaUrl('data:image/svg+xml;utf8,<svg/>', '/retro-vibes/')).toBe(
      'data:image/svg+xml;utf8,<svg/>'
    );
    expect(resolveMediaUrl('https://example.com/box.jpg', '/retro-vibes/')).toBe(
      'https://example.com/box.jpg'
    );
  });
});
