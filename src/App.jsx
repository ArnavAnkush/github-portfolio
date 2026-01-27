import React from "react";
import "./app.scss";
import Dock from "./components/Dock.jsx";
import Nav from "./components/Nav.jsx";
import Welcome from "./components/Welcome.jsx";
import Github from "./components/windows/Github.jsx";
import Note from "./components/windows/Note.jsx";
import Resume from "./components/windows/Resume.jsx";
import Spotify from "./components/windows/Spotify.jsx";
import Cli from "./components/windows/Cli.jsx";

const App = () => {
  return (
    <main>
      <Nav />
      <Welcome />
      <Dock />

      <Github />
      <Note />
      <Resume />
      <Spotify />
      <Cli />
    </main>
  );
};

export default App;
