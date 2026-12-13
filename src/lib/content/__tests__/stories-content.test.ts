import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { parseStoryFile } from '../../story-parser';

const STORIES_DIR = path.join(process.cwd(), 'src', 'stories');
const fileNames = fs.readdirSync(STORIES_DIR).filter((n) => n.endsWith('.md'));

describe('real story content', () => {
  it('all story files parse with valid frontmatter', async () => {
    const failures: string[] = [];
    for (const f of fileNames) {
      try {
        await parseStoryFile(f, STORIES_DIR);
      } catch (err) {
        failures.push(String(err));
      }
    }
    expect(failures).toEqual([]);
  });

  it('every slug exists as an en/ar pair', () => {
    const slugs = new Set(fileNames.map((f) => f.replace(/-ar\.md$/, '').replace(/\.md$/, '')));
    for (const slug of slugs) {
      expect(fileNames).toContain(`${slug}.md`);
      expect(fileNames).toContain(`${slug}-ar.md`);
    }
  });

  it('frontmatter language always matches filename locale', async () => {
    for (const f of fileNames) {
      const story = await parseStoryFile(f, STORIES_DIR);
      expect(`${story.language === 'ar' ? `${story.slug}-ar` : story.slug}.md`).toBe(f);
    }
  });

  it('no two stories in the same locale share identical normalized body text', async () => {
    const seen = new Map<string, string>();
    const duplicates: string[] = [];

    for (const f of fileNames) {
      const story = await parseStoryFile(f, STORIES_DIR);
      const normalizedBody = story.contentHtml
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
      const key = `${story.language}:${normalizedBody}`;
      const existing = seen.get(key);
      if (existing) {
        duplicates.push(`${existing} === ${f}`);
      } else {
        seen.set(key, f);
      }
    }

    expect(duplicates).toEqual([]);
  });

  it('no two stories in the same locale represent the same person', async () => {
    const normalizeText = (value: string): string =>
      value.trim().toLowerCase().replace(/\s+/g, ' ');

    const seenFullNames = new Map<string, string>();
    const seenAuthorCountry = new Map<string, string>();
    const duplicates: string[] = [];

    for (const f of fileNames) {
      const story = await parseStoryFile(f, STORIES_DIR);
      const author = normalizeText(story.author);
      const strippedAuthor = normalizeText(story.author.replace(/\s*\([^)]*\)\s*/g, ' '));
      const country = normalizeText(story.country);

      const authorKeys = new Set([author, strippedAuthor].filter(Boolean));
      for (const name of authorKeys) {
        if (name.split(' ').length >= 2) {
          const fullKey = `${story.language}:${name}`;
          const prev = seenFullNames.get(fullKey);
          if (prev && prev !== f) {
            duplicates.push(`duplicate author "${name}": ${prev} & ${f}`);
          } else {
            seenFullNames.set(fullKey, f);
          }
        }
      }

      const pairKey = `${story.language}:${author}|${country}`;
      const prevPair = seenAuthorCountry.get(pairKey);
      if (prevPair) {
        duplicates.push(
          `duplicate author+country "${author}" (${country || 'blank'}): ${prevPair} & ${f}`,
        );
      } else {
        seenAuthorCountry.set(pairKey, f);
      }
    }

    expect(duplicates).toEqual([]);
  });
});
