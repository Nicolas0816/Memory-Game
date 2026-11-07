// @ts-expect-error SCSS is loaded by the bundler and has no TypeScript module declaration.
import './styles/style.scss';
import { GameThemes } from './interfaces';
import { exitButton, gameMenu, orangePlayerImg, bluePlayerImg, gameResultAgain } from './elements';
import { startGame, resetGame, Player } from './game';
import { themes } from './themes';


let selectedGame:{
    theme: string,
    player: string,
    boardSize: number,
} = {
    theme: '',
    player: '',
    boardSize: 0
};

let startGameButton = document.getElementById('start-game-btn') as HTMLButtonElement;

startGameButton.addEventListener('click', () => {
    if (!selectedGame.theme || !selectedGame.player || !selectedGame.boardSize) {
        alert('Bitte wähle erst alle Optionen aus!');
        return;
    }
    renderGame();
});

//Function to replace styles and images based on the selected theme
function applyTheme(chosenTheme: GameThemes) {
    document.body.style.backgroundColor = chosenTheme.bgColor;
    gameMenu.style.backgroundColor = chosenTheme.menuBgColor;
    orangePlayerImg.src = chosenTheme.orangePlayerImg;
    bluePlayerImg.src = chosenTheme.bluePlayerImg;
    exitButton.style.backgroundColor = chosenTheme.exitButtonColor;
}

function renderGame(){
    const chosenTheme = themes[selectedGame.theme as 'code' | 'gaming'];
    applyTheme(chosenTheme);
    startGame(chosenTheme, selectedGame.boardSize, selectedGame.player as Player);
    hideSettings();
    showGame();
}

function exitGame() {
    resetGame();
    hideGame();
    document.body.style.backgroundColor = '';
    showSettings();
}

exitButton.addEventListener('click', exitGame);
gameResultAgain.addEventListener('click', exitGame);

function hideSettings() {
    let settingsScreen = document.getElementById('settings-overlay') as HTMLDivElement;
    settingsScreen.classList.remove('show');
    settingsScreen.classList.add('hide');
}

function showSettings() {
    let settingsScreen = document.getElementById('settings-overlay') as HTMLDivElement;
    settingsScreen.classList.remove('hide');
    settingsScreen.classList.add('show');
}

function hideGame() {
    let gameScreen = document.getElementById('gamescreen') as HTMLDivElement;
    gameScreen.classList.remove('show');
    gameScreen.classList.add('hide');
}

function showGame() {
    let gameScreen = document.getElementById('gamescreen') as HTMLDivElement;
    gameScreen.classList.remove('hide');
    gameScreen.classList.add('show');
}

let startScreenButton = document.getElementById('startscreen__button') as HTMLButtonElement;
startScreenButton.addEventListener('click', () => {
    let startScreen = document.getElementById('overlay-start') as HTMLDivElement;
    startScreen.classList.remove('show');
    startScreen.classList.add('hide');
    showSettings();
});

//Chosing Game Theme, player and board size
let themeButtons = document.querySelectorAll('input[name="game_themes"]') as NodeListOf<HTMLInputElement>;
themeButtons.forEach((button) => {
    button.addEventListener('change', () => {
        let selectedTheme = document.querySelector('input[name="game_themes"]:checked') as HTMLInputElement;
        console.log(`Selected theme: ${selectedTheme.value}`);
        selectedGame.theme = selectedTheme.value;
        console.log(selectedGame);
    });
});

let playerButtons = document.querySelectorAll('input[name="player"]') as NodeListOf<HTMLInputElement>;
playerButtons.forEach((button) => {
    button.addEventListener('change', () => {
        let selectedPlayer = document.querySelector('input[name="player"]:checked') as HTMLInputElement;
        console.log(`Selected player: ${selectedPlayer.value}`);
        selectedGame.player = selectedPlayer.value;
        console.log(selectedGame);
    });
});

let boardSizeButtons = document.querySelectorAll('input[name="board_size"]') as NodeListOf<HTMLInputElement>;
boardSizeButtons.forEach((button) => {
    button.addEventListener('change', () => {
        let selectedBoardSize = document.querySelector('input[name="board_size"]:checked') as HTMLInputElement;
        console.log(`Selected board size: ${selectedBoardSize.value}`);
        selectedGame.boardSize = parseInt(selectedBoardSize.value);
        console.log(selectedGame);
    });
});