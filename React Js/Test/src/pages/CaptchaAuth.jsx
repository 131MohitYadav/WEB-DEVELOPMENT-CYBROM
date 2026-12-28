import React, { useState, useEffect, useCallback } from "react";


// Only ONE function component now holds all states, handlers, and JSX.
function CaptchaAuth({ onVerified }) {
  const [captcha, setCaptcha] = useState("");
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const generateCaptcha = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ3456789";
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(code);
    setInput("");
    setMessage("");
    setIsError(false);
  }, []);

  useEffect(() => {
    generateCaptcha();
  }, [generateCaptcha]);

  const handleVerify = () => {
    const userValue = input.trim().toUpperCase();

    if (!userValue) {
      setMessage("Please enter the CAPTCHA code.");
      setIsError(true);
      return;
    }

    if (userValue === captcha) {
      setMessage("Verified Successfully!");
      setIsError(false);
      if (onVerified) onVerified(true);
    } else {
      setMessage("Wrong CAPTCHA. Please try again.");
      setIsError(true);
      generateCaptcha();
      if (onVerified) onVerified(false);
    }
  };


  return (
  
    <div style={styles.box}>
      <h3>CAPTCHA Verification</h3>

     
      <div style={styles.captcha}>{captcha}</div>

      <input
        type="text"
        value={input}
        placeholder="Enter the code above"
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleVerify()}
      
        style={styles.input}
      />

      <button onClick={handleVerify} style={styles.button}>
        Verify
      </button>

      <button onClick={generateCaptcha} style={styles.refreshButton}>
        Refresh CAPTCHA
      </button>

      <p style={{ ...styles.message, color: isError ? "red" : "green" }}>
        {message}
      </p>
    </div>
  );
}


const styles = {
  box: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "320px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  captcha: {
    background: "#f5c542",
    color: "#333",
    fontSize: "24px",
    fontWeight: "bold",
    letterSpacing: "6px",
    padding: "12px",
    borderRadius: "8px",
    userSelect: "none",
    marginBottom: "15px",
    fontStyle: "italic",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#000",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "10px",
  },
  refreshButton: {
    width: "100%",
    padding: "10px",
    background: "#555",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "10px",
  },
  message: {
    fontSize: "14px",
    fontWeight: "bold",
    minHeight: "20px",
  },
};

export default CaptchaAuth;