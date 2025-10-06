import React, { useState, useEffect } from "react";
import "./AlertBox.css";

const AlertBox = ({ onSumbit }) => {
  const [playerName, setPlayerName] = useState("");
  const [playerSuggestions, setPlayerSuggestions] = useState([]);

  useEffect(() => {
    // Fetch player names from localStorage
    const nameStore = JSON.parse(localStorage.getItem("scorerstar")) || [];
    const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
    const nameStorage = nameStore.find((x) => x.id === currentMatchId);

    if (nameStorage) {
      const team1Players = nameStorage.teamname_1.players || [];
      const team2Players = nameStorage.teamname_2.players || [];
      const allPlayers = [...team1Players, ...team2Players].flatMap((team) =>
        Object.values(team)
      );
      setPlayerSuggestions(allPlayers);
    }
  }, []);

  const handlePlayerNameChange = (e) => {
    setPlayerName(e.target.value);
  };

  return (
    <div className="alert1">
      <div className="alert">
        <div className="alertbox">
          <input
            list="player-suggestions"
            value={playerName}
            onChange={handlePlayerNameChange}
            type="text"
            className="alert-input"
            placeholder="Player Name"
            required
          />
          <datalist id="player-suggestions">
            {playerSuggestions.map((name, index) => (
              <option key={index} value={name} />
            ))}
          </datalist>
          <button onClick={() => onSumbit(playerName)}>Submit</button>
        </div>
      </div>
    </div>
      
  );
};

export default AlertBox;
