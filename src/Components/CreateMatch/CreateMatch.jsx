import React from "react";
import "./CreateMatch.css";
import moment from "moment";
import logo from "../Images/logo.png";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid"; // Import UUID
import Delete from "../Images/delete.png";

const CreateMatch = () => {
  const navigate = useNavigate();
  const createMatch = JSON.parse(localStorage.getItem("scorerstar"));
  const currentMatchId = JSON.parse(localStorage.getItem("currentMatchId"));
  const currentScorerStar = createMatch?.find((x) => x.id == currentMatchId);

  const onRemove = (e, matchId) => {
    e.stopPropagation();
    const matches = JSON.parse(localStorage.getItem("scorerstar")) || [];
    const updatedMatches = matches.filter((match) => match.id !== matchId);
    localStorage.setItem("scorerstar", JSON.stringify(updatedMatches));
    localStorage.removeItem("currentMatchId");
    navigate("/");
  };
  const pageNavigate = (item) => {
    console.log(item);
    localStorage.setItem("currentMatchId", JSON.stringify(item.id));

    item.status == "Not Started"
      ? navigate("/matchdetails")
      : item.status == "inprogress"
      ? navigate("/scorecard")
      : navigate("/summary");
  };

  const onCreateMatch = () => {
    const previousscorestar = JSON.parse(localStorage.getItem("scorerstar"));

    const newObject = {
      id: uuidv4(),
      teamname_1: {
        name: "TeamName1",
        players: [],
        score: "",
        goalDetails: [{}],
      },
      teamname_2: {
        name: "TeamName2",
        players: [],
        score: "",
        goalDetails: [{}],
      },
      toss: "",
      chooseTo: "",
      matchdate: moment().format("ddd, MMM Do YYYY"),
      totalMatchDuration: "",
      status: "Not Started",
      remainTimeing: "",
    };

    const scorerstar = previousscorestar ? [...previousscorestar] : [];
    scorerstar.push(newObject);

    localStorage.setItem("scorerstar", JSON.stringify(scorerstar));
    localStorage.setItem("currentMatchId", JSON.stringify(newObject.id));

    navigate("/matchdetails");
  };
  return (
    <div className="container">
      <div>
        <div className="content">
      <form>
        <h3> Scorer Star</h3>
        <div className="form-group">
          <img src={logo} alt="" />
        </div>
        <a onClick={onCreateMatch}> Create Match</a>
        {createMatch?.length > 0 && (
          <div className="title">
            <h3>Matches</h3>
            <hr />
          </div>
        )}

        <ul>
          {createMatch?.map((ele) => (
            <li onClick={() => pageNavigate(ele)}>
              <div className="box1">
                <div className="left">
                  <p>
                    {ele.teamname_1.name} vs {ele.teamname_2.name}
                  </p>
                  <p>{ele.matchdate}</p>
                </div>
                <div className="right">
                  <p>{ele.status}</p>
                </div>
                <div className="delete">
                  <img onClick={(e) => onRemove(e, ele.id)} src={Delete} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </form>
    </div>
    </div>
    </div>
  );
};

export default CreateMatch;
