import React, { useState } from "react";
import "./MatchDetails.css";
import { useNavigate } from "react-router-dom";
import Back from "../Images/back.png";
function MatchDetails() {
  const [teamOne, setTeamOne] = useState("");
  const [teamTwo, setTeamTwo] = useState("");
  const [toss, setToss] = useState("");
  const [selection, setSelection] = useState("");
  const [duration, setDuration] = useState("");

  const navigate = useNavigate();

  const allScorerStar = JSON.parse(localStorage.getItem("scorerstar"));
  const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
  const currentScorerStar = allScorerStar.find((x) => x.id == currentMatchId);
  console.log(allScorerStar, currentMatchId, currentScorerStar);

  const handleTeamOneChange = (e) => {
    // currentScorerStar.teamname_1.name = e.target.value;
    setTeamOne(e.target.value);
    // localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
  };

  const handleTeamTwoChange = (e) => {
    setTeamTwo(e.target.value);
  };

  const handleDurationChange = (e) => {
    setDuration(e.target.value);
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!toss || !selection || !duration) {
      console.log(toss, selection, duration);
      alert("Please fill all the fields");
      return;
    }
    currentScorerStar.teamname_1.name = teamOne || "TeamName1";
    currentScorerStar.teamname_2.name = teamTwo || "TeamName2";
    currentScorerStar.toss = toss;

    currentScorerStar.chooseTo = selection;
    currentScorerStar.totalMatchDuration = duration;
    currentScorerStar.remainTimeing = parseInt(duration) * 60;

    currentScorerStar.status = "inprogress";
    localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));

    navigate("/playername");
  };

  const handleBack = () => {
    navigate("/");
  };
  return (
    <form>
      <div className="container">
        <div>
        <div className="content">
        <div className="title">
          <img onClick={handleBack} src={Back} />
          <h2>CREATE MATCH</h2>
        </div>

        <div className="textbox">
          <input
            value={teamOne}
            onChange={handleTeamOneChange}
            type="text"
            placeholder="TeamName1"
            required
          />
        </div>
        <div className="textbox">
          <input
            value={teamTwo}
            onChange={handleTeamTwoChange}
            type="text"
            placeholder="TeamName2"
            required
          />
        </div>

        <div className="radio">
          <h2>*Toss win</h2>
          <div className="radio-1">
            <div className="radio-win">
              <input
                type="radio"
                name="tossWinner"
                checked={toss == (teamOne || "TeamName1")}
                onChange={() => setToss(teamOne || "TeamName1")}
                required
                id="team1"
              />
              <label for="team1">{teamOne ? teamOne : "TeamName1"}</label>
            </div>
            <div className="radio-win">
              <input
                type="radio"
                name="tossWinner"
                checked={toss == (teamTwo || "TeamName2")}
                onChange={() => setToss(teamTwo || "TeamName2")}
                required
                id="team2"
              />
              <label for="team2">{teamTwo ? teamTwo : "TeamName2"}</label>
            </div>
          </div>
        </div>

        <div className="radios">
          <h2>*Choose To</h2>
          <div className="radio-2">
            <input
              type="radio"
              name="selection"
              onChange={() => setSelection("post")}
              required
              id="post"
            />
            <label for="post">Post</label>
            <input
              type="radio"
              name="selection"
              id="touch"
              onChange={() => setSelection("touch")}
              required
            />
            <label for="touch">Touch</label>
          </div>
        </div>

        <div className="box">
          <h2>
            *Total Duration
            <br />
            <span>(minutes)</span>
          </h2>
          <input
            value={duration}
            type="number"
            onChange={handleDurationChange}
            placeholder="Duration"
            required
          />
        </div>

        <div className="btn">
          <button onClick={onSubmit}>CREATE</button>
        </div>
      </div>
      </div>
      </div>
    </form>
  );
}

export default MatchDetails;
