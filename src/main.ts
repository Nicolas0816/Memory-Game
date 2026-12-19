// @ts-expect-error SCSS is loaded by the bundler and has no TypeScript module declaration.
import './styles/style.scss';
import { exitButton, gameResultAgain, themePreview, popup, popupReturn, popupExit } from './elements';
import { startGame, resetGame, Player } from './game';
import { themes } from './themes';


/** Choices made on the settings page, the start button needs all three. */
const selectedGame:{
    theme: string,
    player: string,
    boardSize: number,
} = {
    theme: 'code',
    player: '',
    boardSize: 0
};

/** Loads all images of every theme in the background, so they are cached when the game starts. */
function preloadThemeImages() {
    Object.values(themes).forEach((theme) => {
        const urls = [
            theme.cardBackImg, theme.previewImg, theme.drawImg,
            theme.winnerImg.Orange, theme.winnerImg.Blue, ...theme.images
        ];
        urls.forEach((url) => {
            new Image().src = url;
        });
    });
}

preloadThemeImages();

/** Start button on the settings page. */
const startGameButton = document.getElementById('start-game-btn') as HTMLButtonElement;

/** Enables the start button only if theme, player and board size are chosen. */
function updateStartButton() {
    startGameButton.disabled = !selectedGame.theme || !selectedGame.player || !selectedGame.boardSize;
}

updateStartButton();

startGameButton.addEventListener('click', renderGame);

/** Applies the chosen theme, starts the game and switches from the settings to the game screen. */
function renderGame(){
    const chosenTheme = themes[selectedGame.theme as 'code' | 'gaming'];
    document.body.dataset.theme = selectedGame.theme;
    startGame(chosenTheme, selectedGame.boardSize, selectedGame.player as Player);
    hideSettings();
    showGame();
}

/** Lets the exit popup fly in. */
function openPopup() {
    popup.classList.add('open');
}

/** Closes the exit popup. */
function closePopup() {
    popup.classList.remove('open');
}

/** Leaves the game, resets it and returns to the settings page. */
function exitGame() {
    closePopup();
    resetGame();
    hideGame();
    delete document.body.dataset.theme;
    showSettings();
}

exitButton.addEventListener('click', openPopup);
popupReturn.addEventListener('click', closePopup);
popupExit.addEventListener('click', exitGame);
gameResultAgain.addEventListener('click', exitGame);

/** Hides the settings page. */
function hideSettings() {
    const settingsScreen = document.getElementById('settings-overlay') as HTMLElement;
    settingsScreen.classList.remove('show');
    settingsScreen.classList.add('hide');
}

/** Shows the settings page. */
function showSettings() {
    const settingsScreen = document.getElementById('settings-overlay') as HTMLElement;
    settingsScreen.classList.remove('hide');
    settingsScreen.classList.add('show');
}

/** Hides the game screen. */
function hideGame() {
    const gameScreen = document.getElementById('gamescreen') as HTMLElement;
    gameScreen.classList.remove('show');
    gameScreen.classList.add('hide');
}

/** Shows the game screen. */
function showGame() {
    const gameScreen = document.getElementById('gamescreen') as HTMLElement;
    gameScreen.classList.remove('hide');
    gameScreen.classList.add('show');
}

/** Play button on the start page, leads to the settings page. */
const startScreenButton = document.getElementById('startscreen__button') as HTMLButtonElement;
startScreenButton.addEventListener('click', () => {
    const startScreen = document.getElementById('overlay-start') as HTMLElement;
    startScreen.classList.remove('show');
    startScreen.classList.add('hide');
    showSettings();
});

/** Radio buttons for the theme. */
const themeButtons = document.querySelectorAll('input[name="game_themes"]') as NodeListOf<HTMLInputElement>;

/**
 * Shows the preview image of a theme on the settings page.
 * @param themeName - Key of the theme in `themes` (`code` or `gaming`).
 */
function showThemePreview(themeName: string) {
    themePreview.src = themes[themeName as 'code' | 'gaming'].previewImg;
}

themeButtons.forEach((button) => {
    const label = document.querySelector(`label[for="${button.id}"]`) as HTMLLabelElement;
    [button, label].forEach((element) => {
        element.addEventListener('mouseenter', () => showThemePreview(button.value));
        element.addEventListener('mouseleave', () => showThemePreview(selectedGame.theme));
    });
    button.addEventListener('change', () => {
        const selectedTheme = document.querySelector('input[name="game_themes"]:checked') as HTMLInputElement;
        const selectedThemeName = document.getElementById('settings__chosen--theme') as HTMLParagraphElement;
        selectedGame.theme = selectedTheme.value;
        showThemePreview(selectedGame.theme);
        updateStartButton();
        selectedThemeName.textContent = selectedTheme.value.charAt(0).toUpperCase() + selectedTheme.value.slice(1) + ' Theme';
    });
});

/** Radio buttons for the player. */
const playerButtons = document.querySelectorAll('input[name="player"]') as NodeListOf<HTMLInputElement>;
playerButtons.forEach((button) => {
    button.addEventListener('change', () => {
        const selectedPlayer = document.querySelector('input[name="player"]:checked') as HTMLInputElement;
        const selectedPlayerName = document.getElementById('settings__chosen--player') as HTMLParagraphElement;
        selectedGame.player = selectedPlayer.value;
        updateStartButton();
        selectedPlayerName.textContent = selectedPlayer.value.charAt(0).toUpperCase() + selectedPlayer.value.slice(1);
    });
});

/** Radio buttons for the board size. */
const boardSizeButtons = document.querySelectorAll('input[name="board_size"]') as NodeListOf<HTMLInputElement>;
boardSizeButtons.forEach((button) => {
    button.addEventListener('change', () => {
        const selectedBoardSize = document.querySelector('input[name="board_size"]:checked') as HTMLInputElement;
        const selectedBoardSizeName = document.getElementById('settings__chosen--size') as HTMLParagraphElement;
        selectedGame.boardSize = parseInt(selectedBoardSize.value);
        updateStartButton();
        selectedBoardSizeName.textContent = selectedBoardSize.value + ' cards';
    });
});