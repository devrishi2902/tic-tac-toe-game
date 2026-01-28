let cells = document.querySelectorAll('.cell');
let resetButton = document.querySelector('#reset-button');
let newGameButton = document.querySelector('#new');
let msgBox = document.querySelector('#win-msg');
let msg=document.querySelector('.msg');

let currentPlayer =true;
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5], 
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

cells.forEach((cell) => {
  cell.addEventListener('click',() => {
    if (currentPlayer) {
      cell.innerText = 'X';
      currentPlayer = false;
    } else {
      cell.innerText = 'O';
      currentPlayer = true;
    }
    cell.disabled=true;

    checkWin();
  });
});

const disablecells = () => {
  for(let cell of cells){
    cell.disabled=true;
  }
};

const enablecells = () => {
  for(let cell of cells){
    cell.disabled=false;
    cell.innerText='';
  }
};

const showWinner = (winner) => {
  msgBox.innerText=`${winner} wins!`;
  msg.classList.remove('hide');
  disablecells();
}
const checkWin = () => {
  for(pattern of winningCombinations) {
    let a=cells[pattern[0]].innerText;
    let b=cells[pattern[1]].innerText;
    let c=cells[pattern[2]].innerText;  

    if(a!=='' && a===b && b===c) {
      showWinner(a);
    }
    
  }
};
const resetGame = () => {
  currentPlayer = true;
  enablecells();
  msg.classList.add('hide');
} ;

newGameButton.addEventListener('click', resetGame);
resetButton.addEventListener('click', resetGame);