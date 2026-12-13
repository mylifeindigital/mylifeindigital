/**
 * Content validation schemas (CR-013).
 *
 * Deliberately separate from `content-schemas.ts`, which describes how a
 * section is *rendered*. The two look similar and are not: `showDate: false`
 * means "do not render a date", not "a date is not required". Deriving
 * requirements from display flags would let a purely cosmetic edit switch a
 * validation rule off, so validity is declared here and independently.
 *
 * Every content container extends `baseContentSchema`, so there is a floor
 * nothing publishes below, and containers differ freely above it.
 */

export type FieldType = 'string' | 'boolean' | 'date' | 'string[]';

export interface FieldRule {
    /** The field must be present. */
    required?: boolean;
    /** The field must hold this type when present. */
    type?: FieldType;
    /** A string must not be blank; an array must not be empty. */
    nonEmpty?: boolean;
    /** A string must be exactly one of these words. */
    oneOf?: readonly string[];
}

export interface ContentSchema {
    fields: Record<string, FieldRule>;
}

/**
 * Compose a container schema over the base.
 *
 * A container rule replaces the base rule for that field outright rather than
 * merging property by property, so a container states a field's rule in full
 * and there is never a half-inherited rule to reason about.
 */
export function extend(base: ContentSchema, fields: Record<string, FieldRule>): ContentSchema {
    return { fields: { ...base.fields, ...fields } };
}

/**
 * The verdict words a post can carry (#77). They are the Ideas doc's own
 * words, so a post and the idea it came from never disagree on wording.
 */
export const VERDICTS = ['yes', 'no', 'later', 'done'] as const;
export type Verdict = (typeof VERDICTS)[number];

export function isVerdict(value: unknown): value is Verdict {
    return typeof value === 'string' && (VERDICTS as readonly string[]).includes(value);
}

/**
 * What every content container must satisfy, whatever else it declares.
 */
export const baseContentSchema: ContentSchema = {
    fields: {
        title: { required: true, type: 'string', nonEmpty: true },
        // Absent is fine; a string is not. DraftFilterProcessor tests
        // `metadata.draft === true`, so a quoted "true" is a string and
        // publishes the very file its author meant to hide.
        draft: { type: 'boolean' },
        // Optional at the base. Containers that show a date require it below.
        date: { type: 'date' },
        // Where the idea behind a piece stands (#77). Both optional; `why`
        // is the one-line reason shown next to the verdict.
        verdict: { type: 'string', oneOf: VERDICTS },
        why: { type: 'string', nonEmpty: true },
    },
};

export const contentValidationSchemas: Record<string, ContentSchema> = {
    // A post is a short dated note: a title and a date are all it needs (#85).
    // Everything else (author, hero image, tags, verdict/why) is optional;
    // an author, when given, must still be a real name and not blank.
    posts: extend(baseContentSchema, {
        date: { required: true, type: 'date' },
        author: { type: 'string', nonEmpty: true },
    }),
    // `description` is deliberately absent everywhere: no post has ever
    // carried one, and nothing in web/src renders it. Requiring
    // a field the site ignores would warn on every item forever.
};

/**
 * The schema a container is held to.
 *
 * An undeclared container gets the base alone. This is deliberately unlike
 * `getSchemaForSection`, which falls back to the `posts` *display* schema:
 * inheriting posts' display defaults renders a new section plausibly, but
 * inheriting posts' *rules* would demand an author from a section that has no
 * such concept. Own-property lookup, because the container name comes from a
 * directory on disk.
 */
export function getValidationSchema(container: string): ContentSchema {
    return Object.hasOwn(contentValidationSchemas, container)
        ? contentValidationSchemas[container]
        : baseContentSchema;
}
