import { Layout } from '../components/Layout.js';
import { PostCard } from '../components/PostCard.js';
import { getAllSections, getAllItems } from '../utils/post-cache.js';
import type { AppConfig } from '../config.js';
import type { ContentItem } from '../utils/markdown.js';

/** How many notes the homepage shows before linking on. */
const RECENT_LIMIT = 12;

function dateValue(item: ContentItem): number {
    const time = item.metadata.date ? new Date(item.metadata.date).getTime() : NaN;
    return Number.isNaN(time) ? 0 : time;
}

/**
 * Every piece, newest first, across sections. Reading down the list is the
 * "then and now" the site is for (#79): small steps in date order, dropped
 * ideas next to kept ones, each showing its verdict when it has one (#77).
 */
export function recentItems(items: ContentItem[], limit = RECENT_LIMIT): ContentItem[] {
    return [...items].sort((a, b) => dateValue(b) - dateValue(a)).slice(0, limit);
}

export function indexRoute(config: AppConfig) {
    const sections = getAllSections();
    const allItems = getAllItems();
    const { siteTitle, socialLinks } = config;
    const recent = recentItems(allItems);

    return (
        <Layout title={`${siteTitle} - Home`} siteTitle={siteTitle} sections={sections} socialLinks={socialLinks}>
            {/* What the site is for, in one line (#77, #79) */}
            <section class="hero">
                <h1 class="hero-title">{config.heroTitle} <span class="gradient-text">{siteTitle}</span></h1>
                {config.heroSubtitle && <p class="hero-subtitle">{config.heroSubtitle}</p>}
            </section>

            {recent.length === 0 ? (
                <section class="sections-grid">
                    <div class="empty-state">
                        <p>No content found yet.</p>
                    </div>
                </section>
            ) : (
                <section class="section-group">
                    <div class="section-group-header">
                        <h2 class="section-group-title">Recent notes</h2>
                    </div>

                    <div class="post-card-grid">
                        {recent.map(item => (
                            <PostCard item={item} />
                        ))}
                    </div>

                    {allItems.length > recent.length && (
                        <div class="section-group-footer">
                            {sections.map(section => (
                                <a href={`/${section.slug}`} class="view-all-link">
                                    All {section.items.length} {section.title.toLowerCase()} →
                                </a>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </Layout>
    );
}
