import type { ContentItem } from '../utils/markdown.js';
import { Verdict } from './Verdict.js';

interface PostCardProps {
    item: ContentItem;
}

/**
 * One note in a dated list: date, title, verdict and one line (#90).
 * No picture, tags or section label: the list is the "then and now" of small
 * steps (#79), not a showcase. A picture a note already has still shows on the
 * note's own page.
 */
export function PostCard({ item }: PostCardProps) {
    const { slug, section, metadata } = item;
    const { title, description, date } = metadata;
    const href = `/${section}/${slug}`;

    return (
        <article class="post-card-item">
            <a href={href} class="post-card-link">
                {date && (
                    <time class="post-card-date" datetime={new Date(date).toISOString().slice(0, 10)}>
                        {new Date(date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </time>
                )}
                <h3 class="post-card-title">{title}</h3>
                <Verdict metadata={metadata} />
                {description && (
                    <p class="post-card-description">{description}</p>
                )}
            </a>
        </article>
    );
}
