const game = (function (){
    const gameBoard = [
        [null, null, null],
        [null, null, null],
        [null, null, null], 
    ]

    return {
        createBoard: () => {
            console.log("Board Created");
            return gameBoard;
        }

    }
})();


function createPlayer(sign, turn) {
    return { sign, turn }; 
}



const gameController = (function () {
    const displayMessage = document.querySelector("#message");
    let playerX = createPlayer("x", true);
    let playerO = createPlayer("o", false);


    let board = game.createBoard();


    const playerMove = (row, column) => {

        if (board[row][column] !== null) {
            console.log("Cell already taken! Try again.");
            return;
        }


        board[row][column] = getCurrentPlayer().sign;
        
        if (!checkGameOver()) {
            switchTurn();
        }

    }

    const getCurrentPlayer = () => {
        return playerX.turn === true ? playerX : playerO;
    }

    const switchTurn = () => {
        if (playerX.turn === true && playerO.turn === false) {
            playerX.turn = false;
            playerO.turn = true;
        } else {
            playerX.turn = true;
            playerO.turn = false;
        }
    }


    const checkTie = () => {
         if (checkWinner()) return false;

        // Check if all cells are filled
        for (let row of board) {
            for (let cell of row) {
                if (cell === null) return false;
            }
        }
        return true;
    }

    const checkWinner = () => {
        // Check rows
        for (let row = 0; row < 3; row++) {
            if (board[row][0] && 
                board[row][0] === board[row][1] && 
                board[row][1] === board[row][2]) {
                return board[row][0]; // return "x" or "o"
            }
        }

        // Check columns
        for (let col = 0; col < 3; col++) {
            if (board[0][col] && 
                board[0][col] === board[1][col] && 
                board[1][col] === board[2][col]) {
                return board[0][col];
            }
        }

        // Check diagonals
        if (board[0][0] && 
            board[0][0] === board[1][1] && 
            board[1][1] === board[2][2]) {
            return board[0][0];
        }

        if (board[0][2] && 
            board[0][2] === board[1][1] && 
            board[1][1] === board[2][0]) {
            return board[0][2];
        }

        return null; // no winner yet

    }

    const checkGameOver = () => {
        const winner = checkWinner();
        if (winner) {
            displayMessage.textContent = `Player ${winner.toUpperCase()} wins!`
            return true;
        }

        if (checkTie()) {
            displayMessage.textContent = "Its a tie";
            return true;
        }

        return false; // game continues

    }

    const restartGame = () => {
        board = [
            [null, null, null],
            [null, null, null],
            [null, null, null],
        ];
        return board;
    };

    return {
        playerMove,
        restartGame,
        getCurrentPlayer,
        checkGameOver,
        checkTie,
        checkWinner,
        getBoard: () => board,
        getMessage: () => displayMessage,
    }
})();

const ClickController = (function () {
    const button = document.querySelector("#bt-reset");

    button.addEventListener("click", () => {
        gameController.restartGame();

        gameController.getMessage().textContent = "";

        document.querySelectorAll('.gameboard div').forEach(cell => {
            cell.textContent = '';
        });

        // Re-enable clicks
        enable();

    })

    const enable = function enableBoard() {
        document.querySelectorAll('.gameboard div').forEach(cell => {
            cell.addEventListener('click', handleClick);
        });
    }

    const disable = function disableBoard() {
        document.querySelectorAll('.gameboard div').forEach(cell => {
            cell.removeEventListener('click', handleClick);
        });
    }

    function handleClick(e) {
        const cell = e.target;
        const row = parseInt(cell.dataset.row, 10);
        const col = parseInt(cell.dataset.col, 10);

        gameController.playerMove(row, col);

        // Update UI
        cell.textContent = gameController.getBoard()[row][col];

        // If game is over, disable further clicks
        if (gameController.checkGameOver()) {
            disable();
        }
    }



    return {
        enable,
    }
})();

ClickController.enable();


