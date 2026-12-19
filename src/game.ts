import { GameThemes } from './interfaces';
import {
    gameGrid, gameResult, gameResultText, gameMenuCurrentPlayer,
    orangeCounter, blueCounter, orangePlayer, bluePlayer, gameResultOrange, 
    gameResultBlue, gameOver, gameWinner, gameWinnerIcon, gameEndState, gameWinnerName, gameResultAgain
} from './elements';

/** The two players of the game. */
export type Player = 'Orange' | 'Blue';

/** Time in ms that two non-matching cards stay visible before they flip back. */
const FLIP_BACK_DELAY = 1000;

/** Time in ms the last matched pair stays visible before the game over screen appears. */
const LAST_PAIR_DELAY = 2000;

/** Player whose turn it is. */
let currentPlayer: Player = 'Orange';
/** Points of both players. */
let score = { Orange: 0, Blue: 0 };
/** First card of the current turn, `null` while no card is flipped. */
let firstCard: HTMLElement | null = null;
/** `true` while two non-matching cards are visible, blocks further clicks. */
let locked = false;
/** Number of pairs that are still hidden, the game is over at 0. */
let pairsLeft = 0;
/** Theme of the running game. */
let theme: GameThemes;
/** Counter that is raised on every start and reset, invalidates timers of a previous game. */
let gameId = 0;

/**
 * Returns a shuffled copy of a list (Fisher-Yates), the original stays unchanged.
 * @param items - List to shuffle.
 * @returns The shuffled copy.
 */
function shuffle<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

/**
 * Builds one card element with a back and a front side.
 * The image path is also stored in `data-image` to compare two cards.
 * @param image - Path of the motif on the front side.
 * @returns The card element, not yet part of the document.
 */
function createCard(image: string): HTMLElement {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.image = image;
    card.innerHTML = `
        <div class="card__inner">
            <img class="card__back" src="${theme.cardBackImg}" alt="Card back">
            <img class="card__front" src="${image}" alt="Card">
        </div>`;
    return card;
}

/** Shows the scores, marks the active player and updates the current player icon. */
function updateScoreboard() {
    orangeCounter.textContent = String(score.Orange);
    blueCounter.textContent = String(score.Blue);
    orangePlayer.classList.toggle('active', currentPlayer === 'Orange');
    bluePlayer.classList.toggle('active', currentPlayer === 'Blue');
    gameMenuCurrentPlayer.dataset.player = currentPlayer;
    gameMenuCurrentPlayer.alt = currentPlayer;
}

/** Shows the game over screen with the final score and the winner screen 1.5 s later. */
function showResult() {
    gameResultOrange.textContent = String(score.Orange);
    gameResultBlue.textContent = String(score.Blue);
    gameResult.classList.remove('hide');
    gameResultAgain.textContent = theme.homeButtonText;

    setTimeout(() => {
        showWinner();
    }, 2000);
}

/** Shows the winner (or a draw) on the winner screen and hides the game over screen. */
function showWinner() {
    const { Orange, Blue } = score;
    if (Orange === Blue) {
        showDrawState();
    } else {
        const winner = Orange > Blue ? 'Orange' : 'Blue';
        gameEndState.textContent = `The winner is`;
        gameResultText.textContent = `${winner.toUpperCase()} PLAYER`;
        gameWinnerName.dataset.player = winner;
        gameWinnerIcon.src = theme.winnerImg[winner];
    }
    gameWinner.classList.remove('hide');
    gameOver.classList.add('hide');
}

/** Fills the winner screen for a draw (no winner colour, draw icon). */
function showDrawState() {
        gameEndState.textContent = `It's a`;
        gameResultText.textContent = `Draw!`;
        delete gameWinnerName.dataset.player;
        gameWinnerIcon.src = theme.drawImg;
}

/**
 * Keeps both cards open, scores a point for the current player and ends the game after the last pair.
 * @param first - The first card of the pair.
 * @param second - The second card of the pair.
 */
function handleMatch(first: HTMLElement, second: HTMLElement) {
    first.classList.add('matched');
    second.classList.add('matched');
    score[currentPlayer]++;
    pairsLeft--;
    updateScoreboard();
    if (pairsLeft === 0) showResultLater();
}

/** Locks the board and shows the game over screen after `LAST_PAIR_DELAY`, so the last pair stays visible. */
function showResultLater() {
    locked = true;
    const currentGame = gameId;
    setTimeout(() => {
        if (currentGame === gameId) showResult();
    }, LAST_PAIR_DELAY);
}

/**
 * Locks the board, flips both cards back after `FLIP_BACK_DELAY` and passes the turn to the other player.
 * @param first - The first card of the pair.
 * @param second - The second card of the pair.
 */
function handleMismatch(first: HTMLElement, second: HTMLElement) {
    locked = true;
    const currentGame = gameId;
    setTimeout(() => {
        if (currentGame !== gameId) return;
        first.classList.remove('flipped');
        second.classList.remove('flipped');
        currentPlayer = currentPlayer === 'Orange' ? 'Blue' : 'Orange';
        updateScoreboard();
        locked = false;
    }, FLIP_BACK_DELAY);
}

/**
 * Compares the second flipped card with the first one and handles a match or a mismatch.
 * @param second - The card that was just flipped.
 */
function checkPair(second: HTMLElement) {
    const first = firstCard as HTMLElement;
    firstCard = null;

    if (first.dataset.image === second.dataset.image) {
        handleMatch(first, second);
    } else {
        handleMismatch(first, second);
    }
}

/** Handles all card clicks on the grid (event delegation, so new cards need no listener). */
gameGrid.addEventListener('click', (event) => {
    const card = (event.target as HTMLElement).closest('.card') as HTMLElement | null;
    if (!card || locked || card === firstCard || card.classList.contains('matched')) return;

    card.classList.add('flipped');
    if (firstCard) {
        checkPair(card);
    } else {
        firstCard = card;
    }
});

/**
 * Starts a new game: sets up the state, creates the shuffled cards and shows the scoreboard.
 * @param chosenTheme - Theme with the images for the cards.
 * @param boardSize - Number of cards (16, 24 or 36).
 * @param startPlayer - Player who begins.
 */
export function startGame(chosenTheme: GameThemes, boardSize: number, startPlayer: Player) {
    gameId++;
    theme = chosenTheme;
    pairsLeft = boardSize / 2;
    currentPlayer = startPlayer;
    score = { Orange: 0, Blue: 0 };
    firstCard = null;
    locked = false;

    const images = chosenTheme.images.slice(0, pairsLeft);
    gameGrid.style.setProperty('--columns', boardSize === 16 ? '4' : '6');
    gameGrid.replaceChildren(...shuffle([...images, ...images]).map(createCard));
    gameResult.classList.add('hide');
    updateScoreboard();
}

/** Clears the board and the state when the game is left, so a new game can start cleanly. */
export function resetGame() {
    gameId++;
    gameGrid.replaceChildren();
    gameResult.classList.add('hide');
    gameOver.classList.remove('hide');
    gameWinner.classList.add('hide');
    firstCard = null;
    locked = false;
}
