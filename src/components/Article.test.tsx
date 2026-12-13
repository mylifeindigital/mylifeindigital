import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Article } from './Article.js';
import type { ContentItem } from '../utils/markdown.js';

function note(metadata: ContentItem['metadata']): ContentItem {
    return { slug: 'a-note', section: 'posts', metadata, content: 'Text.', html: '<p>Text.</p>' };
}

describe('Article (#82): one shape for every note and page', () => {
    it('shows a title-and-date note with its text', () => {
        const html = String(Article({ item: note({ title: 'A note', date: '2026-12-13' }) }));
        assert.match(html, /A note/);
        assert.match(html, /December 13, 2026/);
        assert.match(html, /<p>Text\.<\/p>/);
        assert.doesNotMatch(html, /article-author/);
    });

    it('adds the author and verdict when the front matter has them', () => {
        const html = String(Article({
            item: note({ title: 'A note', date: '2026-12-13', author: 'Someone', verdict: 'later', why: 'Not yet.' }),
        }));
        assert.match(html, /by Someone/);
        assert.match(html, /Verdict: later/);
    });

    it('never shows tags', () => {
        const html = String(Article({ item: note({ title: 'A note', date: '2026-12-13', tags: ['x'] }) }));
        assert.doesNotMatch(html, /article-tags/);
    });
});
