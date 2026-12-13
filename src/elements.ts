/** Icon of the player whose turn it is (menu bar). */
export const gameMenuCurrentPlayer = document.getElementById('gamescreen__menu--current-player') as HTMLImageElement;
/** Score of the orange player (menu bar). */
export const orangeCounter = document.getElementById('orange__counter') as HTMLDivElement;
/** Score of the blue player (menu bar). */
export const blueCounter = document.getElementById('blue__counter') as HTMLDivElement;
/** Block of the orange player in the menu bar, gets the class `active` on their turn. */
export const orangePlayer = document.getElementById('player-orange') as HTMLDivElement;
/** Block of the blue player in the menu bar, gets the class `active` on their turn. */
export const bluePlayer = document.getElementById('player-blue') as HTMLDivElement;
/** Exit button in the menu bar, opens the exit popup. */
export const exitButton = document.getElementById('gamescreen__menu--exit') as HTMLButtonElement;
/** Container that holds all memory cards. */
export const gameGrid = document.getElementById('gamescreen__grid') as HTMLDivElement;
/** Overlay that shows the game over and the winner screen. */
export const gameResult = document.getElementById('gamescreen__result') as HTMLDivElement;
/** Text of the winner screen with the name of the winner (or "Draw!"). */
export const gameResultText = document.getElementById('winnerscreen__text--name') as HTMLParagraphElement;
/** Button on the winner screen that leads back to the settings. */
export const gameResultAgain = document.getElementById('winnerscreen__again') as HTMLButtonElement;
/** Final score of the orange player on the game over screen. */
export const gameResultOrange = document.getElementById('orange__counter--result') as HTMLDivElement;
/** Final score of the blue player on the game over screen. */
export const gameResultBlue = document.getElementById('blue__counter--result') as HTMLDivElement;
/** Game over screen with the final score. */
export const gameOver = document.getElementById('gamescreen__result--gameover') as HTMLDivElement;
/** Winner screen that follows the game over screen. */
export const gameWinner = document.getElementById('winnerscreen') as HTMLDivElement;
/** Image on the winner screen (player icon or draw icon). */
export const gameWinnerIcon = document.getElementById('winner-icon') as HTMLImageElement;
/** Line above the winner name ("The winner is" / "It's a"). */
export const gameEndState = document.getElementById('winnerscreen__text--state') as HTMLParagraphElement;
/** Name of the winner, `data-player` colors the text. */
export const gameWinnerName = document.getElementById('winnerscreen__text--name') as HTMLParagraphElement;
/** Exit popup that flies in when the exit button is clicked. */
export const popup = document.getElementById('gamescreen__popup') as HTMLDivElement;
/** Popup button that closes the popup and returns to the game. */
export const popupReturn = document.getElementById('gamescreen__popup--return') as HTMLButtonElement;
/** Popup button that leaves the game and returns to the settings. */
export const popupExit = document.getElementById('gamescreen__popup--exit') as HTMLButtonElement;
/** Preview image of the theme on the settings page. */
export const themePreview = document.getElementById('theme-preview') as HTMLImageElement;
