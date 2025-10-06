import React from "react";
import CreateMatch from "./Components/CreateMatch/CreateMatch";
import { Route, HashRouter, Routes } from "react-router-dom";
import ScoreCard from "./Components/Scorecard/ScoreCard";
import MatchDetails from "./Components/MatchDetails/MatchDetails";
import Summary from "./Components/Summary/Summary";
import AlertBox from "./Components/AlertBox/AlertBox";
import NameStore from "./Components/NameStore/NameStore";
import Popup from "./Components/Popup/Popup";
 

const App = () => {
  return (
    <>
      <HashRouter>
        <Routes>

          <Route path="/" element={<CreateMatch />} />
          <Route path="/matchdetails" element={<MatchDetails />} />
          <Route path="/scorecard" element={<ScoreCard />} />
          <Route path="/playername" element={<NameStore />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/alert" element={<AlertBox />} />
          <Route path="/popup" element={<Popup />} />
        
        </Routes>
      </HashRouter>
    </>
  );
};

export default App;
