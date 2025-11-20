/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
    [0,1,2], 
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8], 
    [2,4,6]
];


/*---------------------------- Variables (state) ----------------------------*/
let board = ['','','','','','','','','',];
let turn = 'X';
let winner = false;
let tie = false;


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');
console.log(squareEls);

const messageEl = document.getElementById('message');
console.log(messageEl);

const resetBtnEl = document.getElementById('reset');


/*-------------------------------- Functions --------------------------------*/
function handleClick(event)
{
    const square = event.target;
    const squareIndex = square.id;

    if (board[squareIndex] === 'X' || board[squareIndex] === 'O') return;

    if (winner) return;

    placePiece(squareIndex);
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
   


    render();
}



function checkForWinner() {
    for (let i = 0; i < winningCombos.length; i++) {

        let a = winningCombos[i][0];
        let b = winningCombos[i][1];
        let c = winningCombos[i][2];

        if (board[a] !== '' &&
            board[a] === board[b] &&
            board[a] === board[c]) {

            winner = true;
            console.log("WINNER FOUND:", board[a]); 
            return;
        }
    }

    console.log("winner:" + winner); 
}

function checkForTie()
{
    if(winner == true)
    {
        return;
    }

    let emptyFound = false;

    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            emptyFound = true; 
            break; 
        }
    }

    if (!emptyFound) {
        tie = true;
    } else {
        tie = false;
    }
}

function switchPlayerTurn()
{
    if(winner == true)
    {
        return;
    }
    else
    {
        if(turn == 'X')
        {
            turn = 'O';
        }
        else
        {
            turn = 'X';
        }
    }
}


function placePiece(index)
{
    board[index] = turn;
    console.log(board);
}

function render()
{
    updateBoard();
    updateMessage();
}

function updateBoard()
{
    for(let i=0; i<board.length; i++)
    {
        const square = squareEls[i];
        const cellValue = board[i];
        square.textContent = cellValue;
        console.log('updateBoard is getting called');
        console.log(square);
        console.log(cellValue);
    }
}

function updateMessage()
{
    if(winner == false && tie == false)
    {
        messageEl.textContent = 'It is ' + turn + ' turn';
    }
    else if(winner == false && tie == true)
    {
        messageEl.textContent = 'Tied!!';
    }
    else
    {
        messageEl.textContent = 'Congrations!! Player ' + turn + ' has won the game.';
    }
}



function init()
{
    console.log('init() function is getting called');
    board =  ['','','','','','','','','',];
    turn = 'X';
    winner = false;
    tie = false;

    render();
}


/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach(square => {
    square.addEventListener('click', handleClick);
});

resetBtnEl.addEventListener('click', init);


init();
