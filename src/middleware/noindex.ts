import type { MiddlewareHandler } from 'hono';

/**
 * Keeps preview copies of the site out of search results (#98).
 *
 * Production is served only from mylifeindigital.co.za (`workers_dev = false`).
 * Anything answered on a `*.workers.dev` host is a preview version uploaded for
 * a content pull request, so it gets `X-Robots-Tag: noindex`. Production
 * responses are left exactly as they were.
 */
export const noindexOffProduction: MiddlewareHandler = async (c, next) => {
    await next();
    if (new URL(c.req.url).hostname.endsWith('.workers.dev')) {
        c.res.headers.set('X-Robots-Tag', 'noindex');
    }
};
