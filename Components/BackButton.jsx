import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackward } from "@fortawesome/free-solid-svg-icons";
import "../src/App.css";
export default function BackButton() {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%" }}>
      <button
        onClick={() => navigate(-1)}
        className="backButton"
        style={{ zIndex: "1000" }}
      >
        <FontAwesomeIcon icon={faBackward} />
      </button>
    </div>
  );
}
