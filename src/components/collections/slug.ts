/** "House of Cards" → "house-of-cards", as in /collections/house-of-cards. */
export const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');
