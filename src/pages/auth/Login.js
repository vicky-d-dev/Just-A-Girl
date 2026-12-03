import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUnlock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import authBg from "../../assets/hero/home4.jpg";
import "../../styles/pages/auth/Auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const isValidEmail = /\S+@\S+\.\S+/.test(normalizedEmail);
    const isValidPassword = password.trim().length >= 8;

    setEmailError("");
    setPasswordError("");

    if (isValidEmail && isValidPassword) {
      alert("Welcome back to Just A Girl!");
      setEmail("");
      setPassword("");
      navigate("/");
      return;
    }

    if (!isValidEmail) setEmailError("Enter a valid email address.");
    if (!isValidPassword) setPasswordError("Password must be at least 8 characters.");
  };

  return (
    <main className="auth" style={{ backgroundImage: `url(${authBg})` }}>
      <div className="auth__shell">
        <div className="auth__copy">
          <p className="auth__eyebrow">Welcome Back</p>
          <h1>Sign in and keep shopping softly.</h1>
          <p>
            Step back into your curated space for beauty, fashion, accessories,
            and all the feminine details you love.
          </p>
        </div>

        <div className="auth__panel">
          <h2>Login</h2>
          <p className="auth__sub">Enter your details to continue.</p>

          <form className="auth__form" onSubmit={handleLogin}>
            <div className="auth__field">
            <input
              type="email"
              placeholder="Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <FontAwesomeIcon icon={faEnvelope} className="auth__icon" />
            {emailError && <p className="auth__error">{emailError}</p>}
          </div>

            <div className="auth__field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
            <FontAwesomeIcon icon={faUnlock} className="auth__icon" />
            {passwordError && <p className="auth__error">{passwordError}</p>}
          </div>

            <div className="auth__meta">
              <label className="auth__check">
              <input type="checkbox" /> Remember Me
            </label>
              <button type="button" className="auth__link-btn">
              Forgot Password?
            </button>
          </div>

            <button type="submit" className="auth__submit">Login</button>

            <p className="auth__switch">
              Don't have an account? <Link to="/sign-up">Sign Up</Link>
            </p>
        </form>
      </div>
      </div>
    </main>
  );
};

export default Login;
