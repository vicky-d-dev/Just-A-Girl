import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import logo from "../../assets/brand/logo-main.png";
import { ProductContext } from "../../products/ProductContext";
import { NAV_ITEMS } from "./navigationLinks";
import DesktopNav from "./DesktopNav";
import MobileHeader from "./MobileHeader";
import MobileMenu from "./MobileMenu";
import MobileBottomNav from "./MobileBottomNav";
import "../../styles/layout/navigation/Navbar.css";

const AUTH_PATHS = ["/login", "/sign-up"];

const Navbar = () => {
  const { cartCount, wishlistCount } = useContext(ProductContext);
  const location = useLocation();
  const wrapRef = useRef(null);

  const [deskOpen, setDeskOpen] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuSub, setMenuSub] = useState(null);

  const path = location.pathname;

  const isPathActive = useMemo(
    () => (target) => {
      if (target === "/") {
        return path === "/";
      }

      if (target === "/login") {
        return AUTH_PATHS.includes(path);
      }

      return path === target;
    },
    [path]
  );

  const isItemActive = useMemo(
    () => (item) => {
      if (isPathActive(item.path)) {
        return true;
      }

      return item.sub?.some((sub) => isPathActive(sub.path)) || false;
    },
    [isPathActive]
  );

  useEffect(() => {
    setDeskOpen(null);
    setMenuOpen(false);
    setMenuSub(null);
  }, [path]);

  useEffect(() => {
    const onClick = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setDeskOpen(null);
      }
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("touchstart", onClick);

    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("touchstart", onClick);
    };
  }, []);

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = oldOverflow;
    }

    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [menuOpen]);

  const toggleDesk = (id) => {
    setDeskOpen((cur) => (cur === id ? null : id));
  };

  const toggleMenu = () => {
    setMenuOpen((cur) => !cur);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMenuSub(null);
  };

  const toggleMenuSub = (id) => {
    setMenuSub((cur) => (cur === id ? null : id));
  };

  return (
    <>
      <header className="nav" ref={wrapRef}>
        <div className="nav-shell">
          <DesktopNav
            items={NAV_ITEMS}
            logo={logo}
            cartCount={cartCount}
            wishlistCount={wishlistCount}
            openId={deskOpen}
            onToggle={toggleDesk}
            onClose={() => setDeskOpen(null)}
            isItemActive={isItemActive}
            isPathActive={isPathActive}
          />

          <MobileHeader logo={logo} menuOpen={menuOpen} onToggle={toggleMenu} />
        </div>

        <MobileMenu
          items={NAV_ITEMS}
          open={menuOpen}
          subId={menuSub}
          onClose={closeMenu}
          onToggleSub={toggleMenuSub}
          isItemActive={isItemActive}
          isPathActive={isPathActive}
        />
      </header>

      <MobileBottomNav
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        isPathActive={isPathActive}
      />
    </>
  );
};

export default Navbar;
