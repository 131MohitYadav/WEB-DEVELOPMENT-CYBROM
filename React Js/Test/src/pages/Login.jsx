import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';
import CaptchaAuth from "./CaptchaAuth";

const Login = () => {
  const navigate = useNavigate();

  // added
  const [showPassword, setShowPassword] = useState(false);

  // state to track Captcha verification

  const[isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  const [formData, setFormData] = useState({
    identifier: "", // username or email
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {
    const { identifier, password } = formData;

    if (!identifier || !password) {
      setError("All fields are required!");
      return;
    }

    // Check if captcha is verified before login or not
    if(!isCaptchaVerified){
        setError("Please verify the CAPTCHA first!");
        return;
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setError("No user found. Please register first!");
      return;
    }

    // ✅ Match by username OR email
    if (
      (storedUser.email === identifier || storedUser.username === identifier) &&
      storedUser.password === password
    ) {
      setError("");
      alert("Login successful!");
      navigate("/home");
    } else {
      setError("Invalid username/email or password!");
      // Reset captcha on failed login attempt
      setIsCaptchaVerified(false);
    }
  };

  return (
    <div className="login21-container">
      <div className="login21-card">
        <div className="login21-form-section">
          <h1 className="login21-logo">
            GY<span>M</span>
          </h1>

          <h2 className="login21-title">Log In</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <input
            type="text"
            name="identifier"  
            placeholder="Username or Email"
            className="login21-input"
            value={formData.identifier}
            onChange={handleChange}
          />
          {/* <input
            type="password"
            name="password"
            placeholder="Password"
            className="login21-input"
            value={formData.password}
            onChange={handleChange}
          /> */}

{/* // some changes for eye-icon // */}

<div className="password-wrapper">
  <input
  type={showPassword ? "text" : "password"}
  name="password"
  placeholder="Password"
  className="login21-input password-input"
  value={formData.password}
  onChange={handleChange}
  />

  <button
  type="button"
  className="eye-btn"
  onClick={() => setShowPassword(!showPassword)}
  >
    <i className={showPassword ? "fa fa-eye-slash" : "fa fa-eye"}></i>
  </button>
</div>


{/* Captcha component right before login button  */}

<div style={{marginBottom: "15px"}}>
  <CaptchaAuth onVerified={setIsCaptchaVerified} />
</div>




          <div className="login21-options">
            <label>
              <input type="checkbox" />
              Keep me logged in
            </label>
            <a href="#" className="login21-forgot">
              Forgot password
            </a>
          </div>

          {/* Disable login button until Captcha is verified */}


          <button className="login-button"
           onClick={handleLogin}
           disabled={!isCaptchaVerified}
           style={{
            opacity: isCaptchaVerified ? 1: 0.5,
            cursor: isCaptchaVerified ? "pointer" : "not-allowed",
           }}
           >
            Log in
          </button>

          <p className="login21-register">
            Don't have an account? <a href="/">Register</a>
          </p>

          <div className="login21-terms">
            <a href="#">Terms of Use</a> | <a href="#">Privacy Policy</a>
          </div>
        </div>

        <div className="login21-image-section">
          <img src="img/g3.jpg" alt="Fitness" className="login21-image" />
        </div>
      </div>
    </div>
  );
};

export default Login;
