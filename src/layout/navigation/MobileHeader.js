import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const MobileHeader = ({ logo, menuOpen, onToggle }) => {
  return (
    <div className="nav-top-wrap">
      <div className="nav-top">
        <button
          type="button"
          className="nav-menu"
          onClick={onToggle}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
        </button>

        <div className="nav-top-logo">
          <img src={logo} alt="Just A Girl logo" />
        </div>
      </div>
    </div>
  );
};

export default MobileHeader;
