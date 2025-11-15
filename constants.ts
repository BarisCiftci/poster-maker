
export const GENRES = ['Action', 'Horror', 'Romance', 'Sci-Fi', 'Fantasy', 'Thriller', 'Comedy', 'Drama'] as const;

export type Genre = typeof GENRES[number];
