/**
 * Article: how every note and page renders (#82).
 *
 * There is one shape. The title, then the date, update date and author when
 * the front matter has them, then the verdict badge, then the text. A table
 * of contents appears beside longer pieces that have headings.
 */

import { raw } from 'hono/html';
import type { ContentItem, Section, TocEntry } from '../utils/markdown.js';
import { Verdict } from './Verdict.js';

interface ArticleProps {
  item: ContentItem;
  section?: Section;
  backLink?: {
    href: string;
    label: string;
  };
}

function formatDate(dateString?: string): string {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * TOC Sidebar component for navigation
 */
function TocSidebar({ toc }: { toc?: TocEntry[] }) {
  if (!toc || toc.length === 0) return null;

  // Filter to h1, h2, and h3 entries
  const entries = toc.filter(entry => entry.level >= 1 && entry.level <= 3);
  if (entries.length === 0) return null;

  return (
    <aside class="article-toc">
      <nav class="toc-nav">
        <h3 class="toc-title">Contents</h3>
        <ul class="toc-list">
          {entries.map(entry => (
            <li class={`toc-item toc-level-${entry.level}`}>
              <a href={`#${entry.slug}`} class="toc-link">
                {entry.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function Article({ item, section, backLink }: ArticleProps) {
  const hasToc = item.toc && item.toc.length > 0;
  const heroImage = item.metadata.image;
  const heroImageAlt = item.metadata.imageAlt || `Cover image for ${item.metadata.title}`;
  const navigation = backLink ?? (section
    ? {
        href: `/${section.slug}`,
        label: section.title,
      }
    : null);

  return (
    <div class={`article-wrapper ${hasToc ? 'has-toc' : ''}`}>
      <TocSidebar toc={item.toc} />

      <article class="article">
        <header class="article-header">
          {navigation && (
            <a href={navigation.href} class="back-link">← {navigation.label}</a>
          )}

          {heroImage && (
            <div class="article-hero">
              <img
                src={heroImage}
                alt={heroImageAlt}
                class="article-hero-image"
                loading="eager"
              />
            </div>
          )}

          <h1 class="article-title">{item.metadata.title}</h1>

          <div class="article-meta">
            {item.metadata.date && (
              <span class="article-date">{formatDate(item.metadata.date)}</span>
            )}
            {item.metadata.updated && item.metadata.updated !== item.metadata.date && (
              <span class="article-updated">
                (Updated: {formatDate(item.metadata.updated as string)})
              </span>
            )}
            {item.metadata.author && (
              <span class="article-author">by {item.metadata.author}</span>
            )}
          </div>

          <Verdict metadata={item.metadata} />

        </header>

        <div class="post-content">{raw(item.html)}</div>

        <footer class="article-footer">
          {navigation && (
            <a href={navigation.href} class="btn">← Back to {navigation.label}</a>
          )}
        </footer>
      </article>
    </div>
  );
}
