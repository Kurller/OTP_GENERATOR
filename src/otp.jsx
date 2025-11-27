import React, { useState, useEffect, useRef } from "react";

export const OTPGenerator = () => {
  const [countText, setCountText] = useState("");
  const [disBtn, setDisBtn] = useState(false);
  const [otp, setOtp] = useState("");
  const timerRef = useRef(null);

  const otpGen = () => {
    return String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
  };

  const handleBtn = () => {
    setOtp(otpGen());
    setDisBtn(true);
    let time = 5;
    setCountText(`Expires in: ${time} seconds`);

    timerRef.current = setInterval(() => {
      time -= 1;
      if (time > 0) {
        setCountText(`Expires in: ${time} seconds`);
      } else {
        setCountText("OTP expired. Click the button to generate a new OTP.");
        setDisBtn(false);
        setOtp("");
        clearInterval(timerRef.current);
      }
    }, 1000);
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {otp || "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="polite">{countText}</p>
      <button
        id="generate-otp-button"
        onClick={handleBtn}
        disabled={disBtn}
      >
        Generate OTP
      </button>
    </div>
  );
};
