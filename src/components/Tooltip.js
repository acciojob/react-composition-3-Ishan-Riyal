import React, { useState } from "react";
import "./../styles/App.css";

const Tooltip = ({ text, children }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="tooltip"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      <span
        className="tooltiptext"
        style={{ visibility: showTooltip ? "visible" : "hidden" }}
      >
        {text}
      </span>
    </div>
  );
};

export default Tooltip;
