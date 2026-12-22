import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ARTICLES_DB } from '../src/data/articles.js';
import { escapeHtml, matchArticles } from '../src/js/matcher.js';

const ROOT = resolve(import.meta.dirname, '..');

describe('ARTICLES_DB schema', () => {
  it('contains 4 unique, complete psychology topics', () => {
    expect(ARTICLES_DB).toHaveLength(4);
    const ids = new Set();
    const required = [
      'id',
      'topic',
      'tag',
      'title',
      'readTime',
      'teaser',
      'keywords',
      'popupBody',
      'reasoning',
      'studies',
      'demoStat',
      'actions'
    ];

    for (const art of ARTICLES_DB) {
      for (const key of required) {
        expect(art).toHaveProperty(key);
      }
      expect(ids.has(art.id)).toBe(false);
      ids.add(art.id);
      expect(art.keywords.length).toBeGreaterThanOrEqual(5);
      expect(art.studies.length).toBeGreaterThanOrEqual(1);
      expect(art.actions.length).toBeGreaterThanOrEqual(1);
      expect(art.demoStat.percent).toBeGreaterThanOrEqual(0);
      expect(art.demoStat.percent).toBeLessThanOrEqual(100);
    }
  });
});

describe('matchArticles', () => {
  const cases = [
    [
      'I just got home from school and feel weirdly heavy and numb. I opened my phone out of habit and scrolled for an hour, now I feel even more drained.',
      'digital-stress'
    ],
    [
      'I have homework to do and know it is simple, but I feel completely stuck and overwhelmed. I cannot start working and my mind feels cluttered.',
      'task-paralysis'
    ],
    [
      'My mind is racing late at night. I barely slept last night and today I keep criticizing myself over tiny things.',
      'circadian-disruption'
    ],
    [
      'I feel constantly on edge like someone is judging me or I am about to make a mistake. My inner critic is so loud today.',
      'cognitive-hypervigilance'
    ]
  ];

  it.each(cases)('ranks %s -> %s first and returns 3 articles', (input, expectedId) => {
    const matched = matchArticles(input);
    expect(matched).toHaveLength(3);
    expect(matched[0].id).toBe(expectedId);
  });
});

describe('escapeHtml', () => {
  it('escapes HTML special characters safely', () => {
    expect(escapeHtml('<img src="x" onerror="alert(1)">&')).toBe(
      '&lt;img src=&quot;x&quot; onerror=&quot;alert(1)&quot;&gt;&amp;'
    );
  });
});

describe('project structure integrity', () => {
  it('keeps all 5 screens, disclaimer, and module entry in index.html', () => {
    const html = readFileSync(resolve(ROOT, 'index.html'), 'utf-8');
    for (const screenId of [
      'screen-start',
      'screen-checkin',
      'screen-articles',
      'screen-detail',
      'screen-archive'
    ]) {
      expect(html).toContain(`id="${screenId}"`);
    }
    expect(html.toLowerCase()).toContain('not medical advice');
    expect(html).toContain('type="module"');
    expect(html).toContain('./src/js/app.js');
    expect(html).toContain('./src/styles/styles.css');
    expect(html).not.toContain('<style>');
    expect(html).not.toContain('<script>');
  });

  it('defines every CSS custom property used in styles.css', () => {
    const css = readFileSync(resolve(ROOT, 'src/styles/styles.css'), 'utf-8');
    const defs = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/g)].map(m => m[1]));
    const uses = new Set([...css.matchAll(/var\((--[a-z0-9-]+)\)/g)].map(m => m[1]));
    const missing = [...uses].filter(v => !defs.has(v));
    expect(missing).toEqual([]);
  });

  it('exposes every inline onclick handler in index.html from app.js', () => {
    const html = readFileSync(resolve(ROOT, 'index.html'), 'utf-8');
    const appJs = readFileSync(resolve(ROOT, 'src/js/app.js'), 'utf-8');
    const called = new Set([...html.matchAll(/onclick="([A-Za-z_]\w*)\(/g)].map(m => m[1]));
    const exposedBlock = appJs.match(/Object\.assign\(window,\s*\{([\s\S]*?)\}\)/);
    expect(exposedBlock).not.toBeNull();
    const exposed = new Set(
      exposedBlock[1]
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
    );
    const missing = [...called].filter(fn => !exposed.has(fn));
    expect(missing).toEqual([]);
  });
});
