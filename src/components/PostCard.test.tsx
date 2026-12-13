import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PostCard } from './PostCard.js';
import type { ContentItem } from '../utils/markdown.js';

function note(metadata: ContentItem['metadata']): ContentItem {
    return { slug: 'a-note', section: 'notes', metadata, content: 'Text.', html: '<p>Text.</p>' };
}

describe('PostCard (#90): one row in a dated list', () => {
    it('shows the date, title and link', () => {
        const html = String(PostCard({ item: note({ title: 'A note', date: '2026-12-13' }) }));
        assert.match(html, /href="\/notes\/a-note"/);
        assert.match(html, /Dec 13, 2026/);
        assert.match(html, /datetime="2026-12-13"/);
        assert.match(html, /A note/);
    });

    it('adds the verdict and one line when the front matter has them', () => {
        const html = String(PostCard({
            item: note({ title: 'A note', date: '2026-12-13', verdict: 'no', why: 'Not worth it.', description: 'One line.' }),
        }));
        assert.match(html, /Verdict: no/);
        assert.match(html, /One line\./);
    });

    it('never shows a picture, tags or a section label', () => {
        const html = String(PostCard({
            item: note({ title: 'A note', date: '2026-12-13', image: 'https://example.com/x.jpg', tags: ['x'] }),
        }));
        assert.doesNotMatch(html, /<img/);
        assert.doesNotMatch(html, /post-card-tag/);
        assert.doesNotMatch(html, /post-card-section/);
    });
});
