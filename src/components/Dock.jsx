import React from "react";
import "./dock.scss";

const Dock = () => {
  return (
    <footer className="dock">
      <div className="icon github">
        <i class="ri-github-fill"></i>
      </div>
      <div className="icon note">
        <i class="ri-sticky-note-fill"></i>
      </div>
      <div className="icon pdf">
        <i class="ri-file-pdf-2-line"></i>
      </div>
      <div className="icon calendar">
        <i class="ri-calendar-fill"></i>
      </div>
      <div className="icon spotify">
        <i class="ri-spotify-fill"></i>
      </div>
      <div className="icon mail">
        <i class="ri-mail-fill"></i>
      </div>
      <div className="icon link">
        <i class="ri-links-fill"></i>
      </div>
      <div className="icon cli">
        <i class="ri-terminal-fill"></i>
      </div>
    </footer>
  );
};

export default Dock;
