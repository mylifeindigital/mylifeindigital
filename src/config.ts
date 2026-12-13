/**
 * Environment bindings type for Cloudflare Workers
 */
export interface Env {
    SITE_TITLE?: string;
    HERO_TITLE?: string;
    HERO_SUBTITLE?: string;
    // Public profile links rendered in the site footer. GITHUB_URL is a
    // profile URL, not an API credential — the Worker holds no credentials
    // at all since CR-029 removed the admin.
    GITHUB_URL?: string;
    TWITTER_URL?: string;
    LINKEDIN_URL?: string;
}

/**
 * Social media links configuration
 */
export interface SocialLinks {
    github?: string;
    twitter?: string;
    linkedin?: string;
}

/**
 * Application configuration derived from environment
 */
export interface AppConfig {
    siteTitle: string;
    heroTitle: string;
    heroSubtitle?: string;
    socialLinks: SocialLinks;
}

/**
 * Get configuration from environment bindings
 */
export function getConfig(env: Env): AppConfig {
    return {
        siteTitle: env.SITE_TITLE || 'Markdown Blog',
        heroTitle: env.HERO_TITLE || 'Welcome to',
        heroSubtitle: env.HERO_SUBTITLE || 'A personal record of chipping away at ideas with technology.',
        socialLinks: {
            github: env.GITHUB_URL,
            twitter: env.TWITTER_URL,
            linkedin: env.LINKEDIN_URL,
        },
    };
}
