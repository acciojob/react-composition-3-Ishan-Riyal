import React from "react";
import "./../styles/App.css";
import Tooltip from "./Tooltip";

const App = () => {
  return (
    <div>
      {/* Do not remove the main div */}
      <Tooltip text="This is a tooltip for the button!">
        <button>Hover over me</button>
      </Tooltip>

      <br />
      <br />

      <Tooltip text="Tooltip on text">
        <span>Hover over this text</span>
      </Tooltip>
    </div>
  );
};

export default App;
