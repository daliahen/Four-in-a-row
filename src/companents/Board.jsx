import {useState} from "react";
import "./Board.css"

export const Board = ({size , playerColors}) => {

    const firstColor = {value : "O" , color : playerColors.player1};
    const secondColor = {value : "O" , color : playerColors.player2};

    const [currentPlayer , setCurrentPlayer] = useState(firstColor);
    const [winner , setWinner] = useState(null);
    const[points , setPoints] = useState({player1 : 0 , player2 : 0});
    const [moves , setMoves] = useState({player1 : 0  , player2 : 0});

    const fillBoard = () => {
        const newBoard = [];
        const cell = {value : "" , color : "black"};

        for (let i = 0; i < size.height; i++) {
            const inner = [];

            for (let j = 0; j < size.width ; j++) {
                inner.push({...cell});
            }
            newBoard.push(inner);
        }
        return newBoard;
    }
    const [board , setBoard] = useState(
         fillBoard()
    )

    const drawPlayer = (rowIndex , colIndex) =>{
        if (winner !== null)  return;
        if (board[rowIndex][colIndex].value !== "") return;

        const newBoard = [...board];

        for (let row = newBoard.length - 1; row >= 0; row--) {
            if (newBoard[row][colIndex].value === "") {
                newBoard[row][colIndex].color = currentPlayer.color;
                newBoard[row][colIndex].value = currentPlayer.value;
                break;
            }
        }
        setBoard(newBoard);
        const isPlayer1 = currentPlayer.color === playerColors.player1;
        const updatedMoves = {
            player1: moves.player1 + (isPlayer1 ? 1 : 0),
            player2: moves.player2 + (!isPlayer1 ? 1 : 0),
        };

        setMoves(updatedMoves);

        const isWin = checkWin(newBoard);
        if (isWin){
            setWinner(currentPlayer);

            setPoints(prev => ({
                player1 : prev.player1 + updatedMoves.player1 ,
                player2: prev.player2 + updatedMoves.player2
            }));
            return;
        }

        setCurrentPlayer(prev => (prev.color === firstColor.color ? secondColor : firstColor));
    }

    const checkWin =()=>{
        for (let i = 0; i <  board.length; i++) { // check 4 in rows
            let counter = 0;
            for (let j = 0; j < board[i].length; j++) {
                if (board[i][j].color === currentPlayer.color){
                    counter++;
                } else {
                    counter = 0;
                }
                if (counter >= 4){
                    setWinner(currentPlayer);
                    return true;
                }
            }
        }
        for (let i = 0; i < board[0].length; i++) { // check 4 in columns
            let counter = 0;
            for (let j = 0; j < board.length; j++) {
                if (board[j][i].color === currentPlayer.color){
                    counter++;
                } else {
                    counter = 0;
                }
                if (counter >= 4){
                    setWinner(currentPlayer);
                    return true;
                }
            }
        }
        for (let i = 0; i < board.length - 3; i++) { // check 4 in diagonal right
            let counter = 0;
            for (let j = 0; j < board[i].length - 3; j++) {
                for (let k = 0; k < 4; k++) {
                    if (board[i + k][j + k].color === currentPlayer.color){
                        counter++;
                    }else {
                        counter = 0;
                    }
                }
                if (counter >= 4){
                    setWinner(currentPlayer);
                    return true;
                }
            }
        }
        for (let i = 0; i <  board.length - 3; i++) { // check 4 in diagonal left
            let counter = 0;
            for (let j = 3; j < board[i].length; j++) {
                for (let k = 0; k < 4; k++) {
                    if (board[i + k][j - k].color === currentPlayer.color){
                        counter++;
                    }else {
                        counter = 0;
                    }
                }
                if (counter >= 4){
                    setWinner(currentPlayer);
                    return true;
                }
            }
        }
        return false;
    }

        const resetButton =()=>{
        setWinner(null)
            setCurrentPlayer(firstColor)
            setBoard(fillBoard())
            setMoves({player1: 0 , player2: 0});
        }

    const print =()=>{
        return (
            <div>
                <h2> game 4 in a row</h2>
            </div>
        )
    }

    return(
        <div className="Board">
            {print()}

            <p>Player 1 points : {points.player1}</p>
            <p>Player 2 points : {points.player2}</p>
            {winner !== null ? (
                <p style={{color: winner.color}}>The winner is : {winner.color}</p>
            ) : (
                <p style={{color : currentPlayer.color} }>Current turn : {currentPlayer.color}</p>
            )}

                <div className="board-container" style={{ gridTemplateColumns: `repeat(${size.width}, 50px)` }}>{
                    board.map((row , i) => {
                    return (row.map((col , j) =>{
                        return(
                            <div key = {i + "-" + j}
                                 className="board-cell"
                                 style={{color : col.color}}
                                 onClick={() =>
                                     drawPlayer(i , j)}>
                                {col.value}
                            </div>
                        )
                    }))
                })}
                </div>
            <button onClick={resetButton}>Reset button</button>
        </div>
    );
}