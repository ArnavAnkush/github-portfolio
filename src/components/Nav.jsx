import React from "react";
import "./Nav.scss";
import DateTime from "./DateTime";

const Nav = () => {
  return (
    <nav>
      <div className="left">
        <div className="apple-icon">
          <i className="ri-apple-fill"></i>
        </div>
        <div className="name">
          <p>Arnav Ankush</p>
        </div>
        <div className="nav-item">
          <p>Portfolio</p>
        </div>
        <div className="nav-item">
          <p>Contacts</p>
        </div>
        <div className="nav-item">
          <p>Projects</p>
        </div>
      </div>
      <div className="right">
        <div className="wifi-icon">
          <i className="ri-wifi-line"></i>
        </div>
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  );
};

export default Nav;
