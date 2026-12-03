import React from "react";
import { Link } from "react-router-dom";
import "../styles/shared/Button.css";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  full = false,
  to,
  type = "button",
  onClick,
  className = "",
  ...rest
}) => {
  const classes = [
    "ui-btn",
    `ui-btn--${variant}`,
    `ui-btn--${size}`,
    full ? "ui-btn--full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
};

export default Button;
