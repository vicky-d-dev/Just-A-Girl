import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

const MobileMenu = ({
  items,
  open,
  subId,
  onClose,
  onToggleSub,
  isItemActive,
  isPathActive
}) => {
  return (
    <>
      <div className={`nav-mask ${open ? "is-on" : ""}`} onClick={onClose} />

      <aside className={`nav-drawer ${open ? "is-on" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile navigation">
          <ul className="nav-m-list">
            {items.map((item) => (
              <li key={item.id} className="nav-m-item">
                {item.sub ? (
                  <>
                    <button
                      type="button"
                      className={`nav-m-link nav-m-btn ${isItemActive(item) ? "is-on" : ""}`}
                      onClick={() => onToggleSub(item.id)}
                      aria-expanded={subId === item.id}
                    >
                      <span>{item.label}</span>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`nav-caret ${subId === item.id ? "is-open" : ""}`}
                      />
                    </button>

                    <ul className={`nav-m-sub ${subId === item.id ? "is-on" : ""}`}>
                      {item.sub.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            className={`nav-m-sub-link ${isPathActive(sub.path) ? "is-on" : ""}`}
                            to={sub.path}
                            onClick={onClose}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    className={`nav-m-link ${isItemActive(item) ? "is-on" : ""}`}
                    to={item.path}
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default MobileMenu;
