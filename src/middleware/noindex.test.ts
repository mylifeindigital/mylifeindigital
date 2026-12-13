import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { Hono } from 'hono';
import { noindexOffProduction } from './noindex.js';

const app = new Hono();
app.use('*', noindexOffProduction);
app.get('/', (c) => c.text('ok'));

describe('noindexOffProduction (#98)', () => {
    it('marks preview hosts noindex', async () => {
        const res = await app.request('https://0a1b2c3d-mylifeindigital-web.example.workers.dev/');
        assert.equal(res.headers.get('X-Robots-Tag'), 'noindex');
    });

    it('leaves production alone', async () => {
        const res = await app.request('https://mylifeindigital.co.za/');
        assert.equal(res.headers.get('X-Robots-Tag'), null);
    });

    it('also marks not-found answers on preview hosts', async () => {
        const res = await app.request('https://x-mylifeindigital-web.example.workers.dev/missing');
        assert.equal(res.status, 404);
        assert.equal(res.headers.get('X-Robots-Tag'), 'noindex');
    });
});
