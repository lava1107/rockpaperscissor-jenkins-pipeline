
import { useState } from "react";
import "./App.css";

function App() {
  const choices = ["✊", "✋", "✌️"];

  const choiceNames = {
    "✊": "Rock",
    "✋": "Paper",
    "✌️": "Scissors",
  };

  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const playGame = (player) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(player);
    setComputerChoice(computer);

    if (player === computer) {
      setResult("It's a Draw! 🤝");
      return;
    }

    const playerWins =
      (player === "✊" && computer === "✌️") ||
      (player === "✋" && computer === "✊") ||
      (player === "✌️" && computer === "✋");

    if (playerWins) {
      setResult("You Win! 🎉");
      setPlayerScore((score) => score + 1);
    } else {
      setResult("Computer Wins! 🤖");
      setComputerScore((score) => score + 1);
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
  };

  return (
    <div className="app">
      <div className="game-container">
        <h1>Rock Paper Scissors</h1>
        <p className="subtitle">Choose your weapon and beat the computer!</p>

        <div className="score-board">
          <div className="score">
            <span>You</span>
            <strong>{playerScore}</strong>
          </div>

          <div className="vs">VS</div>

          <div className="score">
            <span>Computer</span>
            <strong>{computerScore}</strong>
          </div>
        </div>

        <div className="choices-display">
          <div className="choice-box">
            <p>You</p>
            <div className="choice">
              {playerChoice || "❓"}
            </div>
            <span>
              {playerChoice ? choiceNames[playerChoice] : "Waiting..."}
            </span>
          </div>

          <div className="vs-big">VS</div>

          <div className="choice-box">
            <p>Computer</p>
            <div className="choice">
              {computerChoice || "❓"}
            </div>
            <span>
              {computerChoice ? choiceNames[computerChoice] : "Waiting..."}
            </span>
          </div>
        </div>

        <div className="result">
          {result || "Make your choice!"}
        </div>

        <h2>Choose One</h2>

        <div className="buttons">
          <button onClick={() => playGame("✊")}>
            <span>✊</span>
            Rock
          </button>

          <button onClick={() => playGame("✋")}>
            <span>✋</span>
            Paper
          </button>

          <button onClick={() => playGame("✌️")}>
            <span>✌️</span>
            Scissors
          </button>
        </div>

        <button className="reset-button" onClick={resetGame}>
          🔄 Reset Game
        </button>
      </div>
    </div>
  );
}

export default App;

