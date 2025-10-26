const Gameboard = (function () {
    let board = ["", "", "", "", "", "", "", "", ""];
    const getBoard = () => board;
    const setMark = (index, symbol) => {
        if (board[index] === "") {
            board[index] = symbol;
            return true;
        }
        return false;
    };
    const reset = () => board.fill("");
    return { getBoard, setMark, reset };
})();

const Player = (name, symbol) => ({ name, symbol });

const GameController = (function () {
    const playerX = Player("Player X", "X");
    const playerO = Player("Player O", "O");
    let currentPlayer = playerX;
    let gameOver = false;

    const getCurrentPlayer = () => currentPlayer;
    const switchTurn = () => {
        currentPlayer = currentPlayer === playerX ? playerO : playerX;
    };

    const playRound = (index) => {
        if (gameOver) return;

        if (Gameboard.setMark(index, currentPlayer.symbol)) {
            if (checkWin()) {
                gameOver = true;
                DisplayController.updateMessage(`${currentPlayer.name} wins!`);
            } else if (Gameboard.getBoard().every(cell => cell !== "")) {
                gameOver = true;
                DisplayController.updateMessage("It's a tie!");
            } else {
                switchTurn();
                DisplayController.updateMessage(`${currentPlayer.name}'s turn`);
            }
            DisplayController.render();
        }
    };

    const checkWin = () => {
        const b = Gameboard.getBoard();
        const wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6],
        ];
        return wins.some(c => c.every(i => b[i] === currentPlayer.symbol));
    };

    const restart = () => {
        Gameboard.reset();
        currentPlayer = playerX;
        gameOver = false;
        DisplayController.updateMessage(`${currentPlayer.name}'s turn`);
        DisplayController.render();
    };

    return { playRound, restart, getCurrentPlayer };
})();

const DisplayController = (function () {
    const boardDiv = document.querySelector(".board");
    const messageDiv = document.querySelector(".update-message");
    const restartButton = document.querySelector(".restart");

    restartButton.addEventListener("click", GameController.restart);

    const render = () => {
        boardDiv.innerHTML = "";
        Gameboard.getBoard().forEach((cell, index) => {
            const square = document.createElement("div");
            square.classList.add("cell");

            if (cell === 'X') {
                square.classList.add('x');
            } else if (cell === 'O') {
                square.classList.add('o');
            }
            if (cell) {
                square.classList.add('occupied');
            }

            square.textContent = cell;
            square.addEventListener("click", () => GameController.playRound(index));
            boardDiv.appendChild(square);
        });
    };

    const updateMessage = (msg) => {
        messageDiv.textContent = msg;
    };
    updateMessage(`${GameController.getCurrentPlayer().name}'s turn`);
    render();


    return { render, updateMessage };
})();