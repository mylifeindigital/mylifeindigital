import type { ContentItem } from '../utils/markdown.js';
import { Verdict } from './Verdict.js';

interface PostCardProps {
    item: ContentItem;
}

/**
 * Post card component for displaying content items in a grid.
 * Shows the image thumbnail when there is one, then title, description, date, and section badge.
 */
export function PostCard({ item }: PostCardProps) {
    const { slug, section, metadata } = item;
    const { title, description, date, image, tags } = metadata;
    const href = `/${section}/${slug}`;
    
    const hasImage = !!image;
    
    // Format section name for display
    const sectionLabel = section
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    
    return (
        <article class="post-card-item">
            <a href={href} class="post-card-link">
                {/* A note without a picture gets no placeholder: notes are the
                    main content (#79), and a gradient block per card pushed
                    every verdict off a phone's first screen (#77). */}
                {hasImage && (
                    <div class="post-card-image-wrapper">
                        <img
                            src={image}
                            alt={title}
                            class="post-card-image"
                            loading="lazy"
                        />
                    </div>
                )}

                <div class="post-card-content">
                    <div class="post-card-meta">
                        <span class={`post-card-section section-${section}`}>{sectionLabel}</span>
                        {date && (
                            <span class="post-card-date">
                                {new Date(date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric'
                                })}
                            </span>
                        )}
                    </div>
                    
                    <h3 class="post-card-title">{title}</h3>

                    <Verdict metadata={metadata} />
                    
                    {description && (
                        <p class="post-card-description">{description}</p>
                    )}
                    
                    {tags && tags.length > 0 && (
                        <div class="post-card-tags">
                            {tags.slice(0, 3).map(tag => (
                                <span class="post-card-tag">{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </a>
        </article>
    );
}
