import {useState} from "react";
import {Board} from "./Board.jsx";
import "./MenuScreen.css";

export const MenuScreen = () => {
    const [size , setSize] = useState({height : 6 , width : 6});
    const [playerColors , setPlayerColors] = useState({player1 : "" , player2 : ""});
    const colors = ["red", "blue", "green", "yellow", "purple"];

    const [displayBoard, setDisplayBoard] = useState(false);

    const sameColorChosen = playerColors.player1 !== "" &&
        playerColors.player2 !== "" && playerColors.player1 === playerColors.player2;


    const startGame = () => {
        if (sameColorChosen){
            return;
        }
        setDisplayBoard(true);
    };

    return(
        <>
            {
                displayBoard ? <Board size={size} playerColors={playerColors}/> :

        <div className="Menu">
            <h1>Board Settings</h1>

            <label>
                Board hight:
                <input placeholder={"אורך הלוח"}
                    type={"number"}
                    name={"height"}
                    value={size.height}
                    min = {4}
                    max={20}
                    onChange={(e) => setSize({...size , height : Number(e.target.value)})}
                />
            </label>

            <br />

            <label>
                Board width:
                <input placeholder={"רוחב הלוח"}
                    type={"number"}
                    name={"width"}
                    value={size.width}
                    min={4}
                    max={20}
                    onChange={(event) => setSize({...size , width : Number(event.target.value)})}
                />
            </label>

            <br/> <br/>

            <label>
                Player 1 color :
                <select
                    value={playerColors.player1}
                    onChange={(event) => setPlayerColors({...playerColors , player1: event.target.value})}>
                    <option value={""}>Choose color :</option>
                    {colors.map((color) => (
                        <option key={color} value={color}>{color}</option>
                    ))}
                </select>
            </label>

            <br/>

            <label>
                Player 2 color :
                <select value={playerColors.player2}
                        onChange={(event) => setPlayerColors({...playerColors , player2: event.target.value})}>
                    <option value={""}>Choose color :</option>
                    {colors.map((color) => (
                        <option key={color} value={color}>{color}</option>
                    ))}
                </select>
            </label>

            <br/> <br/>

            {sameColorChosen && (
                <p style={{color : "red"}}>
                    Both of the players chose the same color, need to change !
                </p>
            )}

            <button onClick={startGame} disabled={sameColorChosen
                || playerColors.player1 === ""
                || playerColors.player2 === ""}>Start Game</button>

            <div style={{ direction: "rtl", textAlign: "right" }}>
                <p style={{ lineHeight: "1.8" }}>
                    <strong>התוספות שבחרנו לממש במשחק:</strong>
                    <br /><br />

                    <strong>1. לוח בגודל מותאם אישית</strong> –
                    לפני תחילת המשחק, המשתמש בוחר את גובה ורוחב הלוח,
                    והמשחק נבנה אוטומטית לפי הערכים שנבחרו.

                    <br /><br />

                    <strong>2. בחירת צבעים לשחקנים</strong> –
                    כל שחקן בוחר את הצבע שבו ישחק מתוך רשימת צבעים זמינים.
                    שני השחקנים אינם יכולים לבחור את אותו הצבע.

                    <br /><br />

                    <strong>3. הצגת סטטיסטיקה</strong> –
                    בסיום כל משחק, השחקן המנצח מקבל מספר נקודות
                    השווה לכמות האסימונים שהניח על הלוח במהלך המשחק.
                    הניקוד מצטבר לאורך מספר משחקים.
                </p>
            </div>
        </div>
}
    </>
    );
};