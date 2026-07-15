const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameRunning = true;

const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);

function cellClicked(){

    const index = this.dataset.index;

    if(board[index] !== "" || !gameRunning){
        return;
    }

    board[index]=currentPlayer;
    this.textContent=currentPlayer;

    checkWinner();

    if(gameRunning){
        currentPlayer=currentPlayer==="X" ? "O":"X";
        statusText.textContent=`Player ${currentPlayer}'s Turn`;
    }

}

function checkWinner(){

    let winner=false;

    winningCombinations.forEach(combination=>{

        const a=board[combination[0]];
        const b=board[combination[1]];
        const c=board[combination[2]];

        if(a==="" || b==="" || c===""){
            return;
        }

        if(a===b && b===c){
            winner=true;
        }

    });

    if(winner){
        statusText.textContent=`Player ${currentPlayer} Wins!`;
        gameRunning=false;
        return;
    }

    if(!board.includes("")){
        statusText.textContent="Match Draw!";
        gameRunning=false;
    }

}

function restartGame(){

    board=["","","","","","","","",""];

    currentPlayer="X";

    gameRunning=true;

    statusText.textContent="Player X's Turn";

    cells.forEach(cell=>{
        cell.textContent="";
    });

}

