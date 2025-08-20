// === Game Variables ===
let boardState = Array(9).fill(null);
let currentPlayer = 'X';
let isGameOver = false;
let vsAI = false;

// === Cached DOM Elements ===
const cells = document.querySelectorAll('.cell');
const statusDiv = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const toggleAIBtn = document.getElementById('toggleAI');

// === Event Listeners ===
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
toggleAIBtn.addEventListener('click', toggleAI);

// === Functions ===

// Handle cell click
function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (boardState[index] || isGameOver) return;

  makeMove(index, currentPlayer);

  if (checkWinner(currentPlayer)) {
    endGame(`${currentPlayer} wins!`);
    return;
  }
  if (boardState.every(cell => cell)) {
    endGame("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();

  if (vsAI && currentPlayer === 'O' && !isGameOver) {
    setTimeout(aiMove, 300);
  }
}

// Make a move
function makeMove(index, player) {
  boardState[index] = player;
  cells[index].textContent = player;
}

// AI move (random choice)
function aiMove() {
  const emptyIndices = boardState
    .map((val, idx) => (val === null ? idx : null))
    .filter(val => val !== null);

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(randomIndex, 'O');

  if (checkWinner('O')) {
    endGame("O wins!");
    return;
  }
  if (boardState.every(cell => cell)) {
    endGame("It's a draw!");
    return;
  }

  currentPlayer = 'X';
  updateStatus();
}

// Check winner and highlight cells
function checkWinner(player) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  for (const pattern of winPatterns) {
    if (pattern.every(index => boardState[index] === player)) {
      pattern.forEach(index => cells[index].classList.add('win'));
      return true;
    }
  }
  return false;
}

// End game
function endGame(message) {
  isGameOver = true;
  statusDiv.textContent = message;
}

// Update status display
function updateStatus() {
  statusDiv.textContent = `Player ${currentPlayer}'s turn`;
}

// Restart game
function restartGame() {
  boardState.fill(null);
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('win');
  });
  currentPlayer = 'X';
  isGameOver = false;
  updateStatus();
}

// Toggle AI mode
function toggleAI() {
  vsAI = !vsAI;
  toggleAIBtn.textContent = vsAI ? 'Play vs Player' : 'Play vs AI';
  restartGame();
}
