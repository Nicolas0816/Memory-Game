// @ts-expect-error SCSS is loaded by the bundler and has no TypeScript module declaration.
import './styles/style.scss';

let selectedGame:{
    theme: string,
    player: string,
    boardSize: number,
} = {
    theme: '',
    player: '',
    boardSize: 0
};

function showSettings() {
    let settingsScreen = document.getElementById('settings-overlay') as HTMLDivElement;
    settingsScreen.classList.remove('hide');
    settingsScreen.classList.add('show');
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