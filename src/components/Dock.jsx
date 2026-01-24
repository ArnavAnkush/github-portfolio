import React from "react";
import "./dock.scss";

const Dock = () => {
  return (
    <footer className="dock">
      <div className="icon github">
        <i className="ri-github-fill"></i>
        <span className="tooltip">Projects</span>
      </div>

      <div className="icon note">
        <i className="ri-sticky-note-fill"></i>
        <span className="tooltip">Notes</span>
      </div>
      <div className="icon pdf">
        <i className="ri-file-pdf-2-line"></i>
        <span className="tooltip">Resume</span>
      </div>
      <div className="icon calendar">
        <i className="ri-calendar-fill"></i>
        <span className="tooltip">Projects</span>
      </div>
      <div className="icon spotify">
        <i className="ri-spotify-fill"></i>
        <span className="tooltip">My Music</span>
      </div>
      <div className="icon mail">
        <i className="ri-mail-fill"></i>
        <span className="tooltip">Mail</span>
      </div>
      <div className="icon link">
        <i className="ri-links-fill"></i>
        <span className="tooltip">Contacts</span>
      </div>
      <div className="icon cli">
        <i className="ri-terminal-fill"></i>
        <span className="tooltip">Skills</span>
      </div>
    </footer>
  );
};

export default Dock;
