import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Verdict } from './Verdict.js';

describe('Verdict (#77)', () => {
    it('shows the word and the reason', () => {
        const html = String(Verdict({ metadata: { title: 'A', verdict: 'no', why: 'Not worth it.' } }));
        assert.match(html, /Verdict: no/);
        assert.match(html, /verdict-no/);
        assert.match(html, /Not worth it\./);
    });

    it('renders nothing without a verdict', () => {
        assert.equal(Verdict({ metadata: { title: 'A' } }), null);
    });

    it('never shows a word the Ideas doc does not use', () => {
        assert.equal(Verdict({ metadata: { title: 'A', verdict: 'Shipped' } }), null);
    });
});
