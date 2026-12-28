import React, {useState, useEffect, useCallback} from 'react';



 function CaptchaAuth({ onVerified}) {
    const [captcha, setCaptcha] = useState("");
    const[input, setInput] = useState("");
    const[message, setMessage] = useState("");
    const[isError, setIsError] = useState(false);


    const generateCaptcha = useCallback(() => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ3456789"
        let code = "";
        for(let i = 0; i < 5; i++){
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

        if(!userValue){
            setMessage("Please enter the CAPTCHA code.");
            setIsError(true);
            return;
        }

        if ( userValue === captcha){
            setMessage("Verified Successfully!");
            setIsError(false);
            if(onVerified) onVerified(true);
        } else {
            setMessage("Wrong CAPTCHA. Please try again.");
            setIsError(true);
            generateCaptcha();
            if(onVerified) onVerified(false);
        }
    };
}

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
  );
}

export default CaptchaAuth
