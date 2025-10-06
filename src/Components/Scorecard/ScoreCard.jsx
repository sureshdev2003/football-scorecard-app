import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Popup from "../Popup/Popup";
import "./ScoreCard.css";
import Stop from "../Images/stop.png";
import Start from "../Images/start.png";
import Reset from "../Images/reset.png";
import Back from "../Images/back.png";
import AlertBox from "../AlertBox/AlertBox";

const ScoreCard = () => {
  const navigate = useNavigate();

  const allScorerStar = JSON.parse(localStorage.getItem("scorerstar"));
  const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
  const currentdetails = allScorerStar.find((x) => x.id == currentMatchId);

  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);

  const [time, setTime] = useState();
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const [scorePopup, setScorePopup] = useState(false);
  const [scorePopup2, setScorePopup2] = useState(false);
  const [isrender, setrender] = useState(false);

  useEffect(() => {
    if (currentdetails) {
      setTeam1Score(currentdetails?.teamname_1.score || 0);
      setTeam2Score(currentdetails?.teamname_2.score || 0);
    }
    const isPlayed =
      parseInt(currentdetails.totalMatchDuration) * 60 !==
      currentdetails.remainTimeing;
    const remainingTime = isPlayed
      ? currentdetails.remainTimeing
      : parseInt(currentdetails.totalMatchDuration) * 60;
    console.log(isPlayed, "rr", remainingTime, currentdetails);
    setTime(remainingTime > 0 ? remainingTime : 0);
    setrender(true);
  }, []);

  //incrementTeamOne
  const incrementTeam1Score = (name) => {
    console.log(name);
    setTeam1Score(team1Score + 1);
    setScorePopup(false);
    currentdetails.teamname_1.goalDetails.push({
      name,
      time: `${Math.floor(time / 60)}:${
        time % 60 < 10 ? `0${time % 60}` : time % 60
      } `,
      score: team1Score + 1,
    });
    currentdetails.teamname_1.score = team1Score + 1;
    console.log(allScorerStar, 110);
    localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
  };
  //decrementTeamOne
  const decrementTeam1Score = () => {
    setTeam1Score(team1Score === 0 ? 0 : team1Score - 1);

    if (currentdetails.teamname_1.goalDetails.length > 0) {
      currentdetails.teamname_1.goalDetails.pop();
      currentdetails.teamname_1.score = currentdetails.teamname_1.score - 1;
      console.log(currentdetails, 9);

      localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
    }
  };
  //incrementTeamTwo
  const incrementTeam2Score = (name) => {
    setTeam2Score(team2Score + 1);
    setScorePopup2(false);
    currentdetails.teamname_2.goalDetails.push({
      name,
      time: `${Math.floor(time / 60)}:${
        time % 60 < 10 ? `0${time % 60}` : time % 60
      }`,
      score: team2Score + 1,
    });
    currentdetails.teamname_2.score = team2Score + 1;
    localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
  };
  //decrementTeamTwo
  const decrementTeam2Score = () => {
    setTeam2Score(team2Score === 0 ? 0 : team2Score - 1);

    if (currentdetails.teamname_2.goalDetails.length > 0) {
      currentdetails.teamname_2.goalDetails.pop();
      currentdetails.teamname_2.score = currentdetails.teamname_2.score - 1;

      localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleReset = () => {
    setIsActive(false);
    setIsPaused(true);

    // Reset time to the total match duration or 0 if not defined
    const resetTime = currentdetails.totalMatchDuration
      ? parseInt(currentdetails.totalMatchDuration) * 60
      : 0;
    setTime(resetTime);

    // Reset scores for both teams
    setTeam1Score(0);
    setTeam2Score(0);

    // Update current details
    currentdetails.remainTimeing = resetTime;
    currentdetails.teamname_1.score = 0;
    currentdetails.teamname_1.goalDetails = []; // Clear goal details
    currentdetails.teamname_2.score = 0;
    currentdetails.teamname_2.goalDetails = []; // Clear goal details

    // Update localStorage
    localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
  };

  useEffect(() => {
    let interval = null;

    if (isActive && !isPaused) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          const updatedTime = prevTime > 0 ? prevTime - 1 : 0;

          return updatedTime;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isActive, isPaused]);

  useEffect(() => {
    return () => {
      if (isrender) {
        const updatedTime = time > 0 ? time : 0;
        currentdetails.remainTimeing = updatedTime;
        localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
      }
    };
  }, [time]);

  return (
    <div className="container">
      <div className="content">
        <div>
      
      <div className="title">
        <img onClick={handleBack} src={Back} />
        <h2>SCORE CARD</h2>
      </div>
      <div className="timer">
        <div className="stopwatch">
          <h1>{`${Math.floor(time / 60)}:${
            time % 60 < 10 ? `0${time % 60}` : time % 60
          }`}</h1>

          <div className="buttons">
            {!isActive || isPaused ? (
              <img
                onClick={handleStart}
                disabled={isActive && !isPaused}
                src={Start}
                alt=""
              />
            ) : (
              <img
                onClick={handlePause}
                disabled={!isActive || isPaused}
                src={Stop}
                alt=""
              />
            )}
            <img onClick={handleReset} src={Reset} alt="" />
          </div>
        </div>
      </div>
      <div className="teamname1">
        <h1>{currentdetails.teamname_1.name}</h1>
        <div className="team1">
          <button onClick={decrementTeam1Score} className="minus">
            -
          </button>
          <h2>{team1Score}</h2>
          <button
            onClick={() => isActive && setScorePopup(true)}
            className="plus"
          >
            +
          </button>
        </div>
      </div>
      <div className="teamname2">
        <h1>{currentdetails.teamname_2.name}</h1>

        <div className="team2">
          <button onClick={decrementTeam2Score} className="minus">
            -
          </button>
          <h2>{team2Score}</h2>
          <button
            onClick={() => isActive && setScorePopup2(true)}
            className="plus"
          >
            +
          </button>
        </div>
      </div>
      <div className="btn-summary">
        <Popup
          allScorerStar={allScorerStar}
          currentScorerStar={currentdetails}
          time={time}
        />
      </div>
      {scorePopup && <AlertBox onSumbit={incrementTeam1Score} />}
      {scorePopup2 && <AlertBox onSumbit={incrementTeam2Score} />}
    </div>
    </div>
    </div>
  );
};
export default ScoreCard;
