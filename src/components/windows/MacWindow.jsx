import React from "react";
import "./window.scss";
import { Rnd } from "react-rnd";

const MacWindow = ({ children, width = "50vw", height = "60vh" }) => {
  return (
    <Rnd
      default={{
        width: width,
        height: height,
        x: 300,
        y: 200,
      }}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title">
            <p>arnavankush -zsh</p>
          </div>
        </div>
        <div className="main-cont">{children}</div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
