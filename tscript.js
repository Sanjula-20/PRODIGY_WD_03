const board = document.getElementById('board');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let cells = [];
let currentPlayer = 'X';
let boardState = Array(9).fill(null);
let gameActive = true;

const winCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // cols
    [0,4,8], [2,4,6]           // diagonals
];

function startGame() {
    board.innerHTML = '';
    boardState = Array(9).fill(null);
    cells = [];
    gameActive = true;
    currentPlayer = Math.random() < 0.5 ? 'X' : 'O';
    statusDiv.textContent = `Current Player: ${currentPlayer}`;

    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index = i;
        cell.addEventListener('click', onCellClick);
        board.appendChild(cell);
        cells.push(cell);
    }
}

function onCellClick(e) {
    const idx = e.target.dataset.index;
    if (!gameActive || boardState[idx]) return;

    boardState[idx] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());

    if (checkWin(currentPlayer)) {
        statusDiv.textContent = `${currentPlayer} wins! 🎉`;
        gameActive = false;
    } else if (!boardState.includes(null)) {
        statusDiv.textContent = "It's a draw!";
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusDiv.textContent = `Current Player: ${currentPlayer}`;
    }
}

function checkWin(player) {
    return winCombos.some(combo =>
        combo.every(idx => boardState[idx] === player)
    );
}

resetBtn.onclick = startGame;

// Initial start
startGame();
