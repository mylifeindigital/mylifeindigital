import { Layout } from '../components/Layout.js';
import { Article } from '../components/Article.js';
import type { AppConfig } from '../config.js';
import { getAllSections, getStandalonePageBySlug } from '../utils/post-cache.js';

export function aboutRoute(config: AppConfig) {
    const page = getStandalonePageBySlug('about');
    const sections = getAllSections();
    const { siteTitle, socialLinks } = config;

    if (!page) {
        return null;
    }

    return (
        <Layout title={`${page.metadata.title} | ${siteTitle}`} siteTitle={siteTitle} sections={sections} socialLinks={socialLinks}>
            <Article
                item={page}
                backLink={{
                    href: '/',
                    label: 'Home',
                }}
            />
        </Layout>
    );
}
