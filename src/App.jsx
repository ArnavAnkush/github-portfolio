import React from "react";
import "./app.scss";
import Dock from "./components/Dock.jsx";
import Nav from "./components/Nav.jsx";
import Welcome from "./components/Welcome.jsx";
import Github from "./components/windows/Github.jsx";

const App = () => {
  return (
    <main>
      <Nav />
      <Welcome />
      <Dock />

      <Github />
    </main>
  );
};

export default App;
