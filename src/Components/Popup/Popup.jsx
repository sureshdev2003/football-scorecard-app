import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-responsive-modal/styles.css";
import "./Popup.css";
import { Modal } from "react-responsive-modal";

const Popup = ({ allScorerStar, currentScorerStar, time }) => {
  const navigate = useNavigate();

  const onSummary = () => {
    currentScorerStar.status = "completed";
    localStorage.setItem("scorerstar", JSON.stringify(allScorerStar));
    navigate("/summary");
  };

  const [open, setOpen] = useState(false);

  const onOpenModal = () => {
    if (time == 0) {
      onSummary();
    } else {
      setOpen(true);
    }
  };
  const onCloseModal = () => setOpen(false);
  return (
    <div className="popup">
      <button onClick={onOpenModal}>Summary</button>
      <Modal open={open} center>
        <h2> Time Has Not Complete,You Want See the Summay Page...</h2>
        <div className="summary-btn">
          <button className="summary-btn-yes" onClick={onSummary}>
            Yes
          </button>
          <button className="summary-btn-no" onClick={onCloseModal}>
            No
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Popup;
