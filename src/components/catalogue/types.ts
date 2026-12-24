/** A piece as listed in a grid. */
export type Piece = { slug: string; name: string; description: string; categories: string[]; photo: boolean };
/** What a guest gets of a members-only piece: a smudge and its category. */
export type Teaser = { blur?: string; categories: string[] };
