import React from 'react'

const CaptchaAuth = () => {
  return (
    <div style={StyleSheet.box}>
        <h3>CAPTCHA Verification</h3>

        <input
        type='text'
        value={input}
        placeholder="Enter the code above"
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleVerify()}
        style={Styles.input}
        />

        
     <button onClick={handleVerify} style={styles.button}>Verify</button>

<button onClick={generateCaptcha} style={styles.refreshButton}>Refresh CAPTCHA</button>
<p style={{ ...styles.message, color: isError ? "red" : "green"}}>{message}</p>
        
    </div>
  )
}

export default CaptchaAuth
