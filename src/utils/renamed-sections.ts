/**
 * Sections that were renamed, old slug → new slug. "Posts" became "Notes"
 * because what is written now are short dated notes, not blog posts.
 */
export const RENAMED_SECTIONS: Readonly<Record<string, string>> = {
    posts: 'notes',
};

/**
 * Where an old section address now lives, or null to serve it as usual.
 *
 * Redirects only while the old section has no content of its own, so the
 * app and the content folder rename can be deployed in either order.
 */
export function renamedSectionTarget(
    path: string,
    sectionExists: (slug: string) => boolean
): string | null {
    const match = /^\/([^/]+)(\/.*)?$/.exec(path);
    if (!match) return null;
    const [, oldSlug, rest = ''] = match;
    if (!Object.hasOwn(RENAMED_SECTIONS, oldSlug)) return null;
    if (sectionExists(oldSlug)) return null;
    return `/${RENAMED_SECTIONS[oldSlug]}${rest}`;
}
