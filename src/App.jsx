import { useState } from 'react'
import './App.css'


function App() {
  const emptyBoard = [[0, 0, 0],[0, 0, 0],[0, 0, 0]];
  const tokens = ['', 'X', 'O']

  const [turn, setTurn] = useState(1);
  const [board, changeBoard] = useState(emptyBoard);
  const [win, setWin] = useState(false);
  const [tie, setTie] = useState(false);

  async function checkWin(){
    // return 0 if no winner, 1 if X won, 2 if O won
    // check rows
    if (board[0][0] != 0 && board[0][0] == board[0][1] && board[0][0] == board[0][2]) return board[0][0];
    if (board[1][0] != 0 && board[1][0] == board[1][1] && board[1][0] == board[1][2]) return board[1][0];
    if (board[2][0] != 0 && board[2][0] == board[2][1] && board[2][0] == board[2][2]) return board[2][0];
    // check columns
    if (board[0][0] != 0 && board[0][0] == board[1][0] && board[0][0] == board[2][0]) return board[0][0];
    if (board[0][1] != 0 && board[0][1] == board[1][1] && board[0][1] == board[2][1]) return board[0][1];
    if (board[0][2] != 0 && board[0][2] == board[1][2] && board[0][2] == board[2][2]) return board[0][2];
    // check diagonals
    if (board[0][0] != 0 && board[0][0] == board[1][1] && board[0][0] == board[2][2]) return board[0][0];
    if (board[2][0] != 0 && board[2][0] == board[1][1] && board[2][0] == board[0][2]) return board[2][0];
    return 0;
  }

  async function takeTurn(row, col) {
    if (board[row][col] == 0){
      await changeBoard((board) => {
        board[row][col] = turn;
        return board;
      });
      let won = await checkWin();
      console.log(won);
      if (won) {
        await setWin(true);
      } else {
        await setTie(board.flat(2).reduce((acc, cur) => acc && cur != 0, true));
        setTurn((turn) => (turn%2)+1);
      }
    }
  }

  function reset() {
    setTurn(1);
    changeBoard(emptyBoard);
    setWin(false);
    setTie(false);
  }

  function buttonTTT(row, col) {
    return (
      <button style={{color: board[row][col] == 1 ? 'blue' : board[row][col] == 2 ? 'red' : 'white', textShadow: board[row][col] == 1 ? '0px 0px 5px blue' : '0px 0px 5px red'}} onClick={() => takeTurn(row, col)}>
        {tokens[board[row][col]]}
      </button>
    )
  }

  return (
    <>
      <div>
        <h1>Tic-Tac-Toe</h1>
        {win ? (
          <>
          <h3 style={{textShadow: turn == 1 ? '0px 0px 5px blue' : '0px 0px 5px red'}}>{tokens[turn]} Won!</h3>
          </>
        ) : tie? (
          <>
          <h3>It's a Tic-Tac-TIE!</h3>
          </>
        ) : ( <h3 style={{textShadow: turn == 1 ? '0px 0px 5px blue' : '0px 0px 5px red'}}>It's {tokens[turn]}'s Turn</h3> )}
      </div>
      <div className="card">
        <div className="row">
          {buttonTTT(0, 0)}
          {buttonTTT(0, 1)}
          {buttonTTT(0, 2)}
        </div>
        <div className="row">
          {buttonTTT(1, 0)}
          {buttonTTT(1, 1)}
          {buttonTTT(1, 2)}
        </div>
        <div className="row">
          {buttonTTT(2, 0)}
          {buttonTTT(2, 1)}
          {buttonTTT(2, 2)}
        </div>
      </div>
      <p>
        When it's your turn, click on a box to place a marker.<br/>
        Get three straight markers to win!
      </p>
      {(win || tie) && <button onClick={() => reset()}>Play Again?</button>}
    </>
  )
}

export default App
