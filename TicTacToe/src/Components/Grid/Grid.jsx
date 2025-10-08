import React, { useState } from 'react';
import Card from '../Card/Card';
import './Grid.css';
import isWinner from '../../helpers/checkWinner';

const Grid = ({ numberOfCards }) => {
  const [board, setBoard] = useState(Array(numberOfCards).fill(""));
  const [turn, setTurn] = useState(true); // true => o, false => x
  const [winner, setWinner] = useState(null);

  function play(index) {
    if (board[index] !== "" || winner) return; // prevent overwrite
    const newBoard = [...board];
    newBoard[index] = turn ? 'o' : 'x';

    const win = isWinner(newBoard, turn ? 'o' : 'x');
    if (win) setWinner(win);

    setBoard(newBoard);
    setTurn(!turn);
  }

  function resetGame() {
    setBoard(Array(numberOfCards).fill(""));
    setWinner(null);
    setTurn(true);
  }

  return (
    <div className="grid-wrapper">
      {winner && (
        <>
          <h1 className="turn-highlight">Winner is {winner}</h1>
          <button className="reset" onClick={resetGame}>Reset Game</button>
        </>
      )}
      {!winner && (
        <h1 className="turn-highlight">Current turn: {turn ? 'o' : 'x'}</h1>
      )}
      <div className="grid">
        {board.map((elem, indx) => (
          <Card key={indx} onPlay={play} player={elem} index={indx} />
        ))}
      </div>
    </div>
  );
};

export default Grid;
