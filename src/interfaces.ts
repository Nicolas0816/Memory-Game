/**
 * Data of one game theme. Colors and layout of a theme live in SCSS
 * (`body[data-theme]`), this interface only holds what the code needs.
 */
export interface GameThemes {
    /** Display name of the theme. */
    name: string;
    /** Image on the back side of every card. */
    cardBackImg: string;
    /** Preview image on the settings page. */
    previewImg: string;
    /** Image on the winner screen, one for each player. */
    winnerImg: { Orange: string, Blue: string };
    /** Image on the winner screen when the game ends in a draw. */
    drawImg: string;
    /** Card motifs. Needs at least 18 entries for the largest board (36 cards). */
    images: string[];
}
