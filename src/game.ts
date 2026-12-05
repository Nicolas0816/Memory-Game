import { GameThemes } from './interfaces';
import {
    gameGrid, gameResult, gameResultText, gameMenuCurrentPlayer,
    orangeCounter, blueCounter, orangePlayer, bluePlayer, gameResultOrange, 
    gameResultBlue, gameOver, gameWinner, gameWinnerIcon, gameEndState, gameWinnerName
} from './elements';

export type Player = 'Orange' | 'Blue';

const FLIP_BACK_DELAY = 1000;

let currentPlayer: Player = 'Orange';
let score = { Orange: 0, Blue: 0 };
let firstCard: HTMLElement | null = null;
let locked = false;
let pairsLeft = 0;
let theme: GameThemes;
let gameId = 0;

// Fisher-Yates shuffle
function shuffle<T>(items: T[]): T[] {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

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

function updateScoreboard() {
    orangeCounter.textContent = String(score.Orange);
    blueCounter.textContent = String(score.Blue);
    orangePlayer.classList.toggle('active', currentPlayer === 'Orange');
    bluePlayer.classList.toggle('active', currentPlayer === 'Blue');
    gameMenuCurrentPlayer.dataset.player = currentPlayer;
    gameMenuCurrentPlayer.alt = currentPlayer;
}

function showResult() {
    gameResultOrange.textContent = String(score.Orange);
    gameResultBlue.textContent = String(score.Blue);
    gameResult.classList.remove('hide');

    setTimeout(() => {
        showWinner();
    }, 1500);
}

function showWinner() {
    const { Orange, Blue } = score;
    if (Orange === Blue) {
        gameEndState.textContent = `It's a`;
        gameResultText.textContent = `Draw!`;
        delete gameWinnerName.dataset.player;
        gameWinnerIcon.src = theme.drawImg;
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

function checkPair(second: HTMLElement) {
    const first = firstCard as HTMLElement;
    firstCard = null;

    if (first.dataset.image === second.dataset.image) {
        first.classList.add('matched');
        second.classList.add('matched');
        score[currentPlayer]++;
        pairsLeft--;
        updateScoreboard();
        if (pairsLeft === 0) showResult();
        return;
    }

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

export function resetGame() {
    gameId++;
    gameGrid.replaceChildren();
    gameResult.classList.add('hide');
    firstCard = null;
    locked = false;
}
