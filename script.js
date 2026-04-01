const board = document.getElementById("board");
const statusText = document.getElementById("status");

let cells = [];
let currentPlayer = "X";
let gameActive = true;

// Create board
function createBoard() {
  board.innerHTML = "";
  cells = [];

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.classList.add("cell");
    cell.addEventListener("click", () => handleMove(i));
    board.appendChild(cell);
    cells.push(cell);
  }

  statusText.textContent = "Your Turn (X)";
}

createBoard();

// Handle Player Move
function handleMove(index) {
  if (!gameActive || cells[index].textContent !== "") return;

  cells[index].textContent = "X";

  if (checkWinner("X")) {
    statusText.textContent = "You Win!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusText.textContent = "Draw!";
    gameActive = false;
    return;
  }

  aiMove();
}

// AI Move (Minimax)
function aiMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < 9; i++) {
    if (cells[i].textContent === "") {
      cells[i].textContent = "O";
      let score = minimax(cells, 0, false);
      cells[i].textContent = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  cells[move].textContent = "O";

  if (checkWinner("O")) {
    statusText.textContent = "AI Wins!";
    gameActive = false;
    return;
  }

  if (isDraw()) {
    statusText.textContent = "Draw!";
  }
}

// Minimax Algorithm
function minimax(boardState, depth, isMaximizing) {
  if (checkWinner("O")) return 1;
  if (checkWinner("X")) return -1;
  if (isDraw()) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (cells[i].textContent === "") {
        cells[i].textContent = "O";
        let score = minimax(boardState, depth + 1, false);
        cells[i].textContent = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (cells[i].textContent === "") {
        cells[i].textContent = "X";
        let score = minimax(boardState, depth + 1, true);
        cells[i].textContent = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

// Check Winner
function checkWinner(player) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winPatterns.some(pattern =>
    pattern.every(index => cells[index].textContent === player)
  );
}

// Draw Check
function isDraw() {
  return cells.every(cell => cell.textContent !== "");
}

// Restart
function restartGame() {
  gameActive = true;
  createBoard();
}