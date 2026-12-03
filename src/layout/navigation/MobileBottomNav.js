import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faStore,
  faHeart,
  faCartShopping,
  faUser
} from "@fortawesome/free-solid-svg-icons";

const TABS = [
  { id: "home", path: "/", icon: faHouse, label: "Home" },
  { id: "shop", path: "/shop", icon: faStore, label: "Shop" },
  { id: "wishlist", path: "/wishlist", icon: faHeart, label: "Wishlist" },
  { id: "cart", path: "/cart", icon: faCartShopping, label: "Cart" },
  { id: "profile", path: "/login", icon: faUser, label: "Profile" }
];

const MobileBottomNav = ({ cartCount, wishlistCount, isPathActive }) => {
  return (
    <div className="nav-tabbar">
      {TABS.map((tab) => {
        const count =
          tab.id === "cart" ? cartCount : tab.id === "wishlist" ? wishlistCount : 0;

        return (
          <Link
            key={tab.id}
            to={tab.path}
            className={`nav-tab ${isPathActive(tab.path) ? "is-on" : ""}`}
            aria-label={tab.label}
          >
            <span className="nav-ico">
              <FontAwesomeIcon icon={tab.icon} />
              {count > 0 && <span className="nav-badge">{count}</span>}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default MobileBottomNav;
