import { useState } from "react";

import "./App.css";
import Die from "./Die";
import { nanoid } from "nanoid";
function App() {
  const [dice, setdice] = useState(generateAllNewDice());

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
  }

  function rollDice() {
    if (!gameWon) {
      setdice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      );
    } else {
      setdice(generateAllNewDice());
    }
  }

  function hold(id) {
    setdice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }
  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
      id={dieObj.id}
    />
  ));
  return (
    <>
      <main>
        <h1 className="title">Tenzies</h1>
        <p className="para">
          Roll untill all dice are the same. <br />
          Click each dice to freeze it at its current
          <br /> value between rolls
        </p>
        <div className="dice-container">{diceElements}</div>
        <button className="btn" onClick={rollDice}>
          {gameWon ? "New Game" : "Roll"}
        </button>
      </main>
    </>
  );
}

export default App;
