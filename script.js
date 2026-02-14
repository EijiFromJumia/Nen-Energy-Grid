const gridContainer = document.getElementById('grid-container');
const rows = 5;
const cols = 5;
const maxEnergy = 10;
const zeroChance = 0.3;
const safezone = 1;

let playerRow = 0;
let playerCol = 0;
let energy = 0;

let gameover = false

// Grid gen

gridContainer.style.gridTemplateRows = `repeat(${rows}, 50px)`;
gridContainer.style.gridTemplateColumns = `repeat(${cols}, 50px)`;

const grid = [];

for (let r = 0; r < rows; r++) {
    grid[r] = [];
    for (let c = 0; c < cols; c++) {
        let value;

        if ((r === 0 && c === 0) || (r === 0 && c === 1) || (r === 1 && c === 0) || (r === rows - 1 && c === cols - 1)) {
            value = Math.floor(Math.random() * maxEnergy) + 1;
        } else {
            value = Math.random() < zeroChance ? 0 : Math.floor(Math.random() * maxEnergy) + 1;
        }

        grid[r][c] = value;

        const cell = document.createElement('div');
        cell.classList.add('cell');
        if (r === 0 && c === 0) cell.classList.add('player');
        else if (r === rows - 1 && c === cols - 1) cell.classList.add('goal');
        else if (value === 0) cell.classList.add('zero');
        cell.textContent = value;

        cell.dataset.row = r;
        cell.dataset.col = c;

        gridContainer.appendChild(cell);
    }

}

// Movement

document.addEventListener('keydown', (e) => {
    if (gameover) return false;
    let nextRow = playerRow;
    let nextCol = playerCol;

    if (e.key === "ArrowRight") nextCol++;
    else if (e.key === "ArrowDown") nextRow++;
    else return;

    if (nextRow >= rows || nextCol >= cols) return;

    const nextEnergy = grid[nextRow][nextCol];

    if (nextEnergy == 0) { alert("You lost"); gameover = true; return; }

    const prevCell = document.querySelector(`.cell.player`);
    prevCell.classList.remove('player');

    const nextCell = document.querySelector(`.cell[data-row='${nextRow}'][data-col='${nextCol}']`);
    nextCell.classList.add('player');

    playerRow = nextRow;
    playerCol = nextCol;
    energy += nextEnergy;
    document.getElementById('energy-count').textContent = energy;

    if (nextCell.classList.contains('goal')) {
        alert("You reached the goal");
        gameover = true;
    }
});
