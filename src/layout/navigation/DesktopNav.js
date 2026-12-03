import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faUser,
  faCartShopping,
  faChevronDown
} from "@fortawesome/free-solid-svg-icons";

const DesktopNav = ({
  items,
  logo,
  cartCount,
  wishlistCount,
  openId,
  onToggle,
  onClose,
  isItemActive,
  isPathActive
}) => {
  return (
    <div className="nav-row">
      <div className="nav-logo">
        <img src={logo} alt="Just A Girl logo" />
      </div>

      <nav className="nav-main" aria-label="Main navigation">
        <ul className="nav-list">
          {items.map((item) => (
            <li key={item.id} className="nav-item">
              {item.sub ? (
                <>
                  <button
                    type="button"
                    className={`nav-link nav-btn ${isItemActive(item) ? "is-on" : ""}`}
                    onClick={() => onToggle(item.id)}
                    aria-expanded={openId === item.id}
                  >
                    <span>{item.label}</span>
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`nav-caret ${openId === item.id ? "is-open" : ""}`}
                    />
                  </button>

                  {openId === item.id && (
                    <ul className="nav-drop">
                      {item.sub.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            className={`nav-sub ${isPathActive(sub.path) ? "is-on" : ""}`}
                            to={sub.path}
                            onClick={onClose}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link
                  className={`nav-link ${isItemActive(item) ? "is-on" : ""}`}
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

      <div className="nav-act">
        <Link to="/login" aria-label="Profile">
          <FontAwesomeIcon icon={faUser} />
        </Link>

        <Link to="/cart" className="nav-ico" aria-label="Cart">
          <FontAwesomeIcon icon={faCartShopping} />
          {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
        </Link>

        <Link to="/wishlist" className="nav-ico" aria-label="Wishlist">
          <FontAwesomeIcon icon={faHeart} />
          {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
        </Link>
      </div>
    </div>
  );
};

export default DesktopNav;
