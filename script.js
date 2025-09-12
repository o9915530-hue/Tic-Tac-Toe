const cells = document.querySelectorAll(".cell");
const [xScore, drawScore, oScore] = document.querySelectorAll(".result__value");
const modal = document.querySelector(".modal");
const modalTitle = document.querySelector(".modal__title");
const modalButton = document.querySelector(".modal__button");
const winCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let player = "x";

modalButton.addEventListener("click", restartGame);

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (cell.textContent === "") {
      cell.textContent = player;
      checkWin();
      cell.classList.add(player);
      if (player === "x") {
        player = "o";
      } else {
        player = "x";
      }
    }
  });
});

function checkWin() {
  let isWin = false;
  winCombinations.forEach((combination) => {
    const [index1, index2, index3] = combination;
    if (
      cells[index1].textContent === player &&
      cells[index2].textContent === player &&
      cells[index3].textContent === player
    ) {
      showModal(`Player ${player} win!`);
      calculateScore(player);
      isWin = true;
    }
  });
  if (!isWin) {
    let isDraw = true;
    cells.forEach((cell) => {
      if (!cell.textContent) {
        isDraw = false;
      }
    });
    if (isDraw) {
      showModal("Draw");
      calculateScore();
    }
  }
}

function showModal(text) {
  modalTitle.textContent = text;
  modal.classList.add("modal__active");
}

function restartGame() {
  modal.classList.remove("modal__active");
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });
  player = "x";
}

function calculateScore(winner) {
  if (winner === "x") {
    xScore.textContent = +xScore.textContent + 1;
  } else if (winner === "o") {
    oScore.textContent = +oScore.textContent + 1;
  } else {
    drawScore.textContent = +drawScore.textContent + 1;
  }
}
