import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const IconLoader = ({ onFinish }) => {
  const [checked, setChecked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const progressRef = useRef(progress);

  const messages = [
    "لديك عقل لتفكر",
    "هذا الموقع واقعي ولا يمت للهزلية بصِلة",
    "هذا الموقع إنساني ولا يمت للسياسة بصِلة",
    "ابدأ ب ( الخريطة )",
  ];

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (!checked) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            sessionStorage.setItem("humanCheckPassed", "true");
            onFinish();
          }, 300);
          return 100;
        }
        return prev + 1; // 100 خطوة × 100ms = 10 ثواني
      });
    }, 100);

    const messageInterval = setInterval(() => {
      if (progressRef.current >= 100) {
        clearInterval(messageInterval);
        return;
      }
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2500);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, [checked, onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundImage: 'url("../src/assets/background.png")',
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        textAlign: "center",
      }}
    >
      {!checked ? (
        <label
          style={{
            margin: "auto",
            width: "50%",
            height: "20rem",
            backgroundColor: "rgba(128, 128, 128, 0.1)",
            backdropFilter: "blur(2px)",
            border: "1px solid rgba(128, 128, 128, 0.3)",
            color: "#780313",
            fontSize: "1.4rem",
            fontWeight: "600",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h2>هل انت إنسان ؟</h2>
          <div
            style={{ display: "flex", alignItems: "center", marginTop: "1rem" }}
          >
            نعم انا إنسان
            <input
              type="checkbox"
              onChange={(e) => setChecked(e.target.checked)}
              style={{
                width: 20,
                height: 20,
                cursor: "pointer",
                accentColor: "#555",
                border: "2px solid #888",
                borderRadius: 4,
                transition: "border-color 0.3s ease",
                marginRight: "0.5rem",
                marginLeft: "0.5rem",
              }}
            />
          </div>
        </label>
      ) : (
        <>
          <div
            style={{
              position: "relative",
              width: 150,
              height: 150,
              marginBottom: 20,
            }}
          >
            <img
              src="/images/watermelon.png"
              alt="icon"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                opacity: 0.2,
              }}
            />
            <img
              src="/images/watermelon.png"
              alt="icon"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                clipPath: `inset(${100 - progress}% 0 0 0)`,
                transition: "clip-path 0.05s linear",
              }}
            />
          </div>

          <div style={{ fontSize: 28, marginBottom: 10, fontWeight: 700 }}>
            {messages[messageIndex]}
          </div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>
            {Math.round(progress)}%
          </div>
        </>
      )}
    </div>
  );
};

const CheckHumanity = ({ onFinish }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const alreadyChecked = sessionStorage.getItem("humanCheckPassed");
    if (alreadyChecked === "true") {
      setLoading(false);
      onFinish();
    }
  }, [onFinish]);

  return loading ? (
    <IconLoader
      onFinish={() => {
        setLoading(false);
        onFinish();
      }}
    />
  ) : null;
};

export default CheckHumanity;
