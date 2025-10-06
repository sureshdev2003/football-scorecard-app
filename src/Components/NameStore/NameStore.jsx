import React, { useState } from "react";
import "./NameStore.css";
import { Navigate, useNavigate } from "react-router-dom";
import Back from "../Images/back.png";
const NameStore = () => {
  const [activeTab, setActiveTab] = useState("teamOne");
  //TeamOne
  const [teamPlayerName1, setTeamPlayerName1] = useState("");
  const [teamPlayerName2, setTeamPlayerName2] = useState("");
  const [teamPlayerName3, setTeamPlayerName3] = useState("");
  const [teamPlayerName4, setTeamPlayerName4] = useState("");
  const [teamPlayerName5, setTeamPlayerName5] = useState("");
  const [teamPlayerName6, setTeamPlayerName6] = useState("");
  const [teamPlayerName7, setTeamPlayerName7] = useState("");
  const [teamPlayerName8, setTeamPlayerName8] = useState("");
  const [teamPlayerName9, setTeamPlayerName9] = useState("");
  const [teamPlayerName10, setTeamPlayerName10] = useState("");
  const [teamPlayerName11, setTeamPlayerName11] = useState("");
  //TeamTwo
  const [team2PlayerName1, setTeam2PlayerName1] = useState("");
  const [team2PlayerName2, setTeam2PlayerName2] = useState("");
  const [team2PlayerName3, setTeam2PlayerName3] = useState("");
  const [team2PlayerName4, setTeam2PlayerName4] = useState("");
  const [team2PlayerName5, setTeam2PlayerName5] = useState("");
  const [team2PlayerName6, setTeam2PlayerName6] = useState("");
  const [team2PlayerName7, setTeam2PlayerName7] = useState("");
  const [team2PlayerName8, setTeam2PlayerName8] = useState("");
  const [team2PlayerName9, setTeam2PlayerName9] = useState("");
  const [team2PlayerName10, setTeam2PlayerName10] = useState("");
  const [team2PlayerName11, setTeam2PlayerName11] = useState("");
  const Navigate = useNavigate();

  const nameStore = JSON.parse(localStorage.getItem("scorerstar"));
  const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
  const nameStorage = nameStore.find((x) => x.id == currentMatchId);

  const onScore = (e) => {
    Navigate("/scorecard");
    nameStorage.teamname_1.players.push({
      teamPlayerName1,
      teamPlayerName2,
      teamPlayerName3,
      teamPlayerName4,
      teamPlayerName5,
      teamPlayerName6,
      teamPlayerName7,
      teamPlayerName8,
      teamPlayerName9,
      teamPlayerName10,
      teamPlayerName11,
    });
    nameStorage.teamname_2.players.push({
      team2PlayerName1,
      team2PlayerName2,
      team2PlayerName3,
      team2PlayerName4,
      team2PlayerName5,
      team2PlayerName6,
      team2PlayerName7,
      team2PlayerName8,
      team2PlayerName9,
      team2PlayerName10,
      team2PlayerName11,
    });
    localStorage.setItem("scorerstar", JSON.stringify(nameStore));
  };
  //TeamOne
  const handlePlayerName1Change = (e) => {
    setTeamPlayerName1(e.target.value);
  };
  const handlePlayerName2Change = (e) => {
    setTeamPlayerName2(e.target.value);
  };
  const handlePlayerName3Change = (e) => {
    setTeamPlayerName3(e.target.value);
  };
  const handlePlayerName4Change = (e) => {
    setTeamPlayerName4(e.target.value);
  };
  const handlePlayerName5Change = (e) => {
    setTeamPlayerName5(e.target.value);
  };
  const handlePlayerName6Change = (e) => {
    setTeamPlayerName6(e.target.value);
  };
  const handlePlayerName7Change = (e) => {
    setTeamPlayerName7(e.target.value);
  };
  const handlePlayerName8Change = (e) => {
    setTeamPlayerName8(e.target.value);
  };
  const handlePlayerName9Change = (e) => {
    setTeamPlayerName9(e.target.value);
  };
  const handlePlayerName10Change = (e) => {
    setTeamPlayerName10(e.target.value);
  };
  const handlePlayerName11Change = (e) => {
    setTeamPlayerName11(e.target.value);
  };
  //Teamtwo
  const handleteam2PlayerName1Change = (e) => {
    setTeam2PlayerName1(e.target.value);
  };
  const handleteam2PlayerName2Change = (e) => {
    setTeam2PlayerName2(e.target.value);
  };
  const handleteam2PlayerName3Change = (e) => {
    setTeam2PlayerName3(e.target.value);
  };
  const handleteam2PlayerName4Change = (e) => {
    setTeam2PlayerName4(e.target.value);
  };
  const handleteam2PlayerName5Change = (e) => {
    setTeam2PlayerName5(e.target.value);
  };
  const handleteam2PlayerName6Change = (e) => {
    setTeam2PlayerName6(e.target.value);
  };
  const handleteam2PlayerName7Change = (e) => {
    setTeam2PlayerName7(e.target.value);
  };
  const handleteam2PlayerName8Change = (e) => {
    setTeam2PlayerName8(e.target.value);
  };
  const handleteam2PlayerName9Change = (e) => {
    setTeam2PlayerName9(e.target.value);
  };
  const handleteam2PlayerName10Change = (e) => {
    setTeam2PlayerName10(e.target.value);
  };
  const handleteam2PlayerName11Change = (e) => {
    setTeam2PlayerName11(e.target.value);
  };
  const handleBack = () => {
    Navigate("/");
  };

  const renderTeamOne = () => (
    <div className="textboxs">
      <div className="header">
        <div className="text">{nameStorage.teamname_1.name}</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <input
          type="text"
          value={teamPlayerName1}
          onChange={handlePlayerName1Change}
          placeholder="Captain Name"
        />
        <input
          type="text"
          value={teamPlayerName2}
          onChange={handlePlayerName2Change}
          placeholder="Player Name 2"
        />
        <input
          type="text"
          value={teamPlayerName3}
          onChange={handlePlayerName3Change}
          placeholder="Player Name 3"
        />
        <input
          type="text"
          value={teamPlayerName4}
          onChange={handlePlayerName4Change}
          placeholder="Player Name 4"
        />
        <input
          type="text"
          value={teamPlayerName5}
          onChange={handlePlayerName5Change}
          placeholder="Player Name 5"
        />
        <input
          type="text"
          value={teamPlayerName6}
          onChange={handlePlayerName6Change}
          placeholder="Player Name 6"
        />
        <input
          type="text"
          value={teamPlayerName7}
          onChange={handlePlayerName7Change}
          placeholder="Player Name 7"
        />
        <input
          type="text"
          value={teamPlayerName8}
          onChange={handlePlayerName8Change}
          placeholder="Player Name 8"
        />
        <input
          type="text"
          value={teamPlayerName9}
          onChange={handlePlayerName9Change}
          placeholder="Player Name 9"
        />
        <input
          type="text"
          value={teamPlayerName10}
          onChange={handlePlayerName10Change}
          placeholder="Player Name 10"
        />
        <input
          type="text"
          value={teamPlayerName11}
          onChange={handlePlayerName11Change}
          placeholder="Player Name 11"
        />
      </div>
      <button
        className="text-button"
        value={activeTab === "teamTwo" ? "active" : ""}
        onClick={() => setActiveTab("teamTwo")}
      >
        Next
      </button>
      </div>
   
  );

  const renderTeamTwo = () => (
    <div className="textboxs">
      <div className="header">
        <div className="text">{nameStorage.teamname_2.name}</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <input
          type="text"
          value={team2PlayerName1}
          onChange={handleteam2PlayerName1Change}
          placeholder="Captain Name"
        />
        <input
          type="text"
          value={team2PlayerName2}
          onChange={handleteam2PlayerName2Change}
          placeholder="Player Name 2"
        />
        <input
          type="text"
          value={team2PlayerName3}
          onChange={handleteam2PlayerName3Change}
          placeholder="Player Name 3"
        />
        <input
          type="text"
          value={team2PlayerName4}
          onChange={handleteam2PlayerName4Change}
          placeholder="Player Name 4"
        />
        <input
          type="text"
          value={team2PlayerName5}
          onChange={handleteam2PlayerName5Change}
          placeholder="Player Name 5"
        />
        <input
          type="text"
          value={team2PlayerName6}
          onChange={handleteam2PlayerName6Change}
          placeholder="Player Name 6"
        />
        <input
          type="text"
          value={team2PlayerName7}
          onChange={handleteam2PlayerName7Change}
          placeholder="Player Name 7"
        />
        <input
          type="text"
          value={team2PlayerName8}
          onChange={handleteam2PlayerName8Change}
          placeholder="Player Name 8"
        />
        <input
          type="text"
          value={team2PlayerName9}
          onChange={handleteam2PlayerName9Change}
          placeholder="Player Name 9"
        />
        <input
          type="text"
          value={team2PlayerName10}
          onChange={handleteam2PlayerName10Change}
          placeholder="Player Name 10"
        />
        <input
          type="text"
          value={team2PlayerName11}
          onChange={handleteam2PlayerName11Change}
          placeholder="Player Name 11"
        />
      </div>
      <div className="button">
        <button className="text-button" onClick={onScore}>
          Submit
        </button>
      </div>
    </div>
  );

  return (
    <div className="background">
      <div className="tabs">
        <img className="back-btn" onClick={handleBack} src={Back} />

        <button
          className={activeTab === "teamOne" ? "active" : ""}
          onClick={() => setActiveTab("teamOne")}
        >
          Team One
        </button>
        <button
          className={activeTab === "teamTwo" ? "active" : ""}
          onClick={() => setActiveTab("teamTwo")}
        >
          Team Two
        </button>
      </div>

      <div className="horizontal">
        {activeTab === "teamOne" && renderTeamOne()}
        {activeTab === "teamTwo" && renderTeamTwo()}
      </div>
    </div>
    
  );
};

export default NameStore;
