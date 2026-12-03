import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faUser,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";
import authBg from "../../assets/hero/homecurated.jpg";
import "../../styles/pages/auth/Auth.css";

const Signup = () => {
  const navigate = useNavigate();

  const [firstname, setFirstname] = useState("");
  const [middlename, setMiddlename] = useState("");
  const [lastname, setLastname] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [agreeError, setAgreeError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();

    setEmailError("");
    setUsernameError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setAgreeError("");

    const normalizedEmail = email.trim().toLowerCase();
    const isEmailValid = /\S+@\S+\.\S+/.test(normalizedEmail);
    const isUsernameValid = username.length >= 8 && username.length <= 16;
    const isPasswordValid =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
        password
      );
    const isConfirmMatch = password === confirmPassword;

    if (!isEmailValid) setEmailError("Please enter a valid email address.");
    if (!isUsernameValid)
      setUsernameError("Username must be 8-16 characters.");
    if (!isPasswordValid)
      setPasswordError(
        "Password must be 8+ chars, incl. uppercase, lowercase, number, symbol."
      );
    if (!isConfirmMatch)
      setConfirmPasswordError("Passwords do not match.");
    if (!agree) setAgreeError("You must agree to the terms.");

    if (
      isEmailValid &&
      isUsernameValid &&
      isPasswordValid &&
      isConfirmMatch &&
      agree
    ) {
      alert("Account created successfully!");
      setFirstname("");
      setMiddlename("");
      setLastname("");
      setState("");
      setCity("");
      setEmail("");
      setUsername("");
      setPassword("");
      setConfirmPassword("");
      setAgree(false);
      navigate("/login");
    }
  };

  return (
    <main className="auth" style={{ backgroundImage: `url(${authBg})` }}>
      <div className="auth__shell">
        <div className="auth__copy">
          <p className="auth__eyebrow">Join Just A Girl</p>
          <h1>Create your account in one soft step.</h1>
          <p>
            Set up your details and keep your favorite finds, orders, and
            curated picks closer in one place.
          </p>
        </div>

        <div className="auth__panel">
          <h2>Sign Up</h2>
          <p className="auth__sub">Create your account to get started.</p>

          <form className="auth__form" onSubmit={handleSignup}>
            <div className="auth__field">
            <input
              type="text"
              placeholder="First Name"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>

            <div className="auth__row">
              <div className="auth__field">
              <input
                type="text"
                placeholder="Middle Name"
                value={middlename}
                onChange={(e) => setMiddlename(e.target.value)}
              />
            </div>
              <div className="auth__field">
              <input
                type="text"
                placeholder="Last Name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>
          </div>

            <div className="auth__row">
              <div className="auth__field">
            <input
              type="text"
              placeholder="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </div>

              <div className="auth__field">
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
            </div>

            <div className="auth__field">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <FontAwesomeIcon icon={faUser} className="auth__icon" />
            {usernameError && <p className="auth__error">{usernameError}</p>}
          </div>

            <div className="auth__field">
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <FontAwesomeIcon icon={faEnvelope} className="auth__icon" />
            {emailError && <p className="auth__error">{emailError}</p>}
          </div>

            <div className="auth__field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              className="auth__icon auth__icon--button"
              onClick={() => setShowPassword(!showPassword)}
            />
            {passwordError && <p className="auth__error">{passwordError}</p>}
          </div>

            <div className="auth__field">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <FontAwesomeIcon
              icon={showConfirm ? faEyeSlash : faEye}
              className="auth__icon auth__icon--button"
              onClick={() => setShowConfirm(!showConfirm)}
            />
            {confirmPasswordError && (
              <p className="auth__error">{confirmPasswordError}</p>
            )}
          </div>

            <div className="auth__agree">
              <label className="auth__agree">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              I agree to the Terms & Conditions
            </label>
          </div>
            {agreeError && <p className="auth__error">{agreeError}</p>}

            <button type="submit" className="auth__submit">Sign Up</button>

            <p className="auth__switch">
              Already have an account? <Link to="/login">Login</Link>
            </p>
        </form>
      </div>
      </div>
    </main>
  );
};

export default Signup;
