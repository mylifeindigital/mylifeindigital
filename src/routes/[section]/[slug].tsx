import { Layout } from '../../components/Layout.js';
import { Article } from '../../components/Article.js';
import { getItemBySlug, getSectionBySlug, getAllSections } from '../../utils/post-cache.js';
import type { AppConfig } from '../../config.js';

export function contentItemRoute(sectionSlug: string, itemSlug: string, config: AppConfig) {
    const item = getItemBySlug(sectionSlug, itemSlug);
    const section = getSectionBySlug(sectionSlug);
    const allSections = getAllSections();
    const { siteTitle, socialLinks } = config;

    if (!item || !section) {
        return null;
    }

    return (
        <Layout title={`${item.metadata.title} | ${siteTitle}`} siteTitle={siteTitle} sections={allSections} socialLinks={socialLinks}>
            <Article item={item} section={section} />
        </Layout>
    );
}
