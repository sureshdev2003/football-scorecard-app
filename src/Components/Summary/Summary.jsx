import React from "react";
import { useNavigate } from "react-router-dom";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";
import Home from "../Images/homeicon.png";
import Download from "../Images/download.png";
import "./Summary.css";

const Summary = () => {
  const summary = JSON.parse(localStorage.getItem("scorerstar"));
  const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
  const currentSummary = summary.find((x) => x.id === currentMatchId);

  const navigate = useNavigate();

  const onCompleted = () => {
    navigate("/");
  };

  const handleDownload = async () => {
    const summaryText = `
      Match Summary
      ${currentSummary.teamname_1.name} vs ${currentSummary.teamname_2.name}

      Goals: ${currentSummary.teamname_1.score || 0} - ${
      currentSummary.teamname_2.score || 0
    }

      ${currentSummary.toss} won the toss and chose to ${currentSummary.chooseTo}

      Team 1: ${currentSummary.teamname_1.name}
      ${currentSummary.teamname_1.goalDetails
        .map((goal) => `${goal.name} - ${goal.time}`)
        .join("\n")}

      Team 2: ${currentSummary.teamname_2.name}
      ${currentSummary.teamname_2.goalDetails
        .map((goal) => `${goal.name} - ${goal.time}`)
        .join("\n")}
    `;

    try {
      await Filesystem.writeFile({
        path: "Match_Summary.txt",
        data: summaryText,
        directory: Directory.Documents,
        encoding: Encoding.UTF8,
      });

      alert("Summary downloaded successfully! , save in mobile document"); 
    } catch (error) {
      console.error("Error saving file:", error);
      alert("Failed to download summary.");
    }
  };

  return (
    <div className="summary">
      <div className="header-img">
        <img
          className="home-icon"
          onClick={onCompleted}
          src={Home}
          alt="Home"
        />
        <img
          className="download-icon"
          onClick={handleDownload}
          src={Download}
          alt="Download"
        />
      </div>
      <h1 className="summary-title">SUMMARY</h1>
      <div className="teams">
        <h1>
          {currentSummary.teamname_1.name}
          <br />
          <span> vs </span>
          {currentSummary.teamname_2.name}
        </h1>
      </div>
      <h2>
        Goals = <span>{currentSummary.teamname_1.score || 0} </span> -{" "}
        <span>{currentSummary.teamname_2.score || 0}</span>
      </h2>
      <p className="toss-summary">
        <span>{currentSummary.toss}</span> won the toss and chose to{" "}
        <span>{currentSummary.chooseTo}</span>
      </p>

      <div className="summary-team1">
        <h5>{currentSummary.teamname_1.name}</h5>
        <ul>
          {currentSummary.teamname_1.goalDetails.map((el, index) => (
            <li key={index}>
              {el.name} {el.time}
            </li>
          ))}
        </ul>
      </div>
      <div className="summary-team2">
        <h5>{currentSummary.teamname_2.name}</h5>
        <ul>
          {currentSummary.teamname_2.goalDetails.map((el, index) => (
            <li key={index}>
              {el.name} {el.time}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Summary;


