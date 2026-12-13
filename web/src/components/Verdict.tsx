import { isVerdict, type Verdict as VerdictWord } from '../schemas/content-validation-schemas.js';
import type { ContentMetadata } from '../utils/markdown.js';

export interface VerdictInfo {
    word: VerdictWord;
    why?: string;
}

/**
 * The verdict a piece carries, or null (#77).
 *
 * An unknown word is never shown: validation already reports it, and a badge
 * reading "Verdict: Shipped" would claim a word the Ideas doc doesn't use.
 */
export function verdictOf(metadata: ContentMetadata): VerdictInfo | null {
    if (!isVerdict(metadata.verdict)) return null;
    const why = typeof metadata.why === 'string' && metadata.why.trim() ? metadata.why.trim() : undefined;
    return { word: metadata.verdict, why };
}

/**
 * A small "Verdict: no" badge, with the one-line reason beside it when there
 * is one. Renders nothing for a piece without a verdict, so those look as
 * they always did.
 */
export function Verdict({ metadata, showWhy = true }: { metadata: ContentMetadata; showWhy?: boolean }) {
    const verdict = verdictOf(metadata);
    if (!verdict) return null;

    return (
        <p class={`verdict verdict-${verdict.word}`}>
            <span class="verdict-badge">Verdict: {verdict.word}</span>
            {showWhy && verdict.why && <span class="verdict-why">{verdict.why}</span>}
        </p>
    );
}
