const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let board = [];

function printBoard() {
    for (let i = 0; i < 9; i++) {
        let line = "";

        for (let j = 0; j < 9; j++) {
            line += board[i][j] + " ";
        }

        console.log(line);
    }
}

function isSafe(row, col, num) {

    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) {
            return false;
        }
    }

    for (let i = 0; i < 9; i++) {
        if (board[i][col] === num) {
            return false;
        }
    }

    let startRow = row - (row % 3);
    let startCol = col - (col % 3);

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[startRow + i][startCol + j] === num) {
                return false;
            }
        }
    }

    return true;
}

function countOptions(row, col) {

    let count = 0;

    for (let num = 1; num <= 9; num++) {
        if (isSafe(row, col, num)) {
            count++;
        }
    }

    return count;
}

function findBestCell() {

    let bestRow = -1;
    let bestCol = -1;
    let bestCount = 10;

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                let count = countOptions(row, col);

                if (count === 0) {
                    return [-2, -2];
                }

                if (count < bestCount) {
                    bestCount = count;
                    bestRow = row;
                    bestCol = col;
                }

                if (bestCount === 1) {
                    return [bestRow, bestCol];
                }
            }
        }
    }

    return [bestRow, bestCol];
}

function solve() {

    let cell = findBestCell();

    let row = cell[0];
    let col = cell[1];

    if (row === -1) {
        return true;
    }

    if (row === -2) {
        return false;
    }

    for (let num = 1; num <= 9; num++) {

        if (isSafe(row, col, num)) {

            board[row][col] = num;

            if (solve()) {
                return true;
            }

            board[row][col] = 0;
        }
    }

    return false;
}

function readRows(row) {

    if (row === 9) {

        console.log("\nOriginal Sudoku:");
        printBoard();

        if (solve()) {

            console.log("\nSolved Sudoku:");
            printBoard();

        } else {

            console.log("\nNo solution exists.");
        }

        rl.close();
        return;
    }

    rl.question(
        "Enter row " + (row + 1) + " (use 0 for empty): ",
        function(answer) {

            let values = [];

            for (let i = 0; i < answer.length; i++) {

                let character = answer[i];

                if (character >= "0" && character <= "9") {
                    values[values.length] = Number(character);
                }
            }

            if (values.length !== 9) {

                console.log("Please enter exactly 9 numbers.");

                readRows(row);
                return;
            }

            board[row] = values;

            readRows(row + 1);
        }
    );
}

console.log("Sudoku Solver");
console.log("Enter 9 rows.");
console.log("Use 0 for empty cells.\n");

readRows(0);