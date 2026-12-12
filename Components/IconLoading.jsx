import React, { useState, useEffect } from "react";

const IconLoading = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2.5;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 150,
          height: 150,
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

      <div
        style={{
          marginTop: "1rem",
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        {Math.floor(progress)}%
      </div>
    </div>
  );
};

export default IconLoading;
