import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { renamedSectionTarget } from './renamed-sections.js';

const none = () => false;

describe('renamedSectionTarget: Posts became Notes', () => {
    it('sends the old section and its notes to /notes', () => {
        assert.equal(renamedSectionTarget('/posts', none), '/notes');
        assert.equal(renamedSectionTarget('/posts/', none), '/notes/');
        assert.equal(renamedSectionTarget('/posts/the-site-is-for-me', none), '/notes/the-site-is-for-me');
    });

    it('leaves other addresses alone', () => {
        assert.equal(renamedSectionTarget('/notes/a', none), null);
        assert.equal(renamedSectionTarget('/postscript', none), null);
        assert.equal(renamedSectionTarget('/', none), null);
    });

    it('serves /posts as usual while that folder still has content', () => {
        assert.equal(renamedSectionTarget('/posts/a', (slug) => slug === 'posts'), null);
    });
});
