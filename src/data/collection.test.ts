import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { COLLECTION } from './collection';

const SLUG_RE = /^[a-z0-9-]+$/;
const EXTERNAL_OR_DATA_RE = /^(data:|https?:\/\/)/i;

describe('COLLECTION integrity', () => {
  it('has unique, URL-safe slugs and non-empty Title names', () => {
    const slugs = new Set<string>();
    for (const title of COLLECTION) {
      expect(title.name.trim().length, `empty name for ${title.slug}`).toBeGreaterThan(0);
      expect(title.slug, `invalid slug: ${title.slug}`).toMatch(SLUG_RE);
      expect(slugs.has(title.slug), `duplicate slug: ${title.slug}`).toBe(false);
      slugs.add(title.slug);
    }
  });

  it('has unique, non-empty Copy ids across all Titles', () => {
    const copyIds = new Set<string>();
    for (const title of COLLECTION) {
      for (const copy of title.copies) {
        expect(copy.id.trim().length, `empty copy id in ${title.slug}`).toBeGreaterThan(0);
        expect(copyIds.has(copy.id), `duplicate copy id: ${copy.id}`).toBe(false);
        copyIds.add(copy.id);
      }
    }
  });

  it('references existing files in public/ for all local photo paths', () => {
    const publicDir = join(process.cwd(), 'public');
    for (const title of COLLECTION) {
      for (const copy of title.copies) {
        for (const photo of copy.photos ?? []) {
          if (EXTERNAL_OR_DATA_RE.test(photo.src)) continue;
          const relative = photo.src.replace(/^\/+/, '');
          const filePath = join(publicDir, relative);
          expect(existsSync(filePath), `missing photo file: public/${relative}`).toBe(true);
        }
      }
    }
  });
});
