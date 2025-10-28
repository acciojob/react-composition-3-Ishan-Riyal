import React from "react";
import "./../styles/App.css";
import Tooltip from "./Tooltip";

const App = () => {
  return (
    <div>
      {/* Do not remove the main div */}
      <h1>React Tooltip Example</h1>

      <Tooltip text="This is a tooltip for the button!">
        <button>Hover over me</button>
      </Tooltip>

      <br />
      <br />

      <Tooltip text="Tooltip on text">
        <span style={{ borderBottom: "1px dotted black", cursor: "pointer" }}>
          Hover over this text
        </span>
      </Tooltip>
    </div>
  );
};

export default App;
