import React from "react";

export default function MoodStats({ emotionStats }) {
  const stats = Object.entries(emotionStats || {});
  const total = stats.reduce((sum, [, v]) => sum + v, 0) || 1;

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      position: "relative",
      overflow: "hidden",
      background: "url('/151092209_10487501.jpg') center center/cover no-repeat"
    }}>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(24,13,37, 0.52)",
        zIndex: 1
      }} />
      <div style={{
        minWidth: 480,
        minHeight: 210,
        maxWidth: 720,
        background: "rgba(255,255,255,0.97)",
        borderRadius: "2.1em",
        boxShadow: "0 5px 38px 0 #bb34d350",
        padding: "58px 48px",
        border: "2.5px solid #bb34d3",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 2,
        position: "absolute",
        top: "50%", left: "50%", transform: "translate(-50%, -50%)"
      }}>
        <h2 style={{
          color: "#bb34d3", fontWeight: 900, fontSize: "1.7rem",
          letterSpacing: 1, marginBottom: 25, textAlign: "center"
        }}>
          Mood Distribution (Session)
        </h2>
        {(!stats || stats.length === 0) ? (
          <div style={{ color: "#888", marginTop: 18, fontSize: "1.16em" }}>
            No moods detected yet.
          </div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "100%" }}>
            {stats.map(([label, v]) => (
              <li key={label} style={{
                marginBottom: 20, fontWeight: 700, color: "#7b488d", fontSize: "1.15em"
              }}>
                <span style={{ color: "#bb34d3" }}>
                  {label.charAt(0).toUpperCase() + label.slice(1)}
                </span>
                <span style={{
                  marginLeft: 16, color: "#4a69ec", fontWeight: 500, fontSize: "0.98em"
                }}>
                  ({Math.round(v * 100 / total)}%) {v} times
                </span>
                <div style={{
                  marginTop: 7,
                  height: 11, borderRadius: 5,
                  width: Math.max(v*360/total, 18) + "px",
                  background: "linear-gradient(90deg, #bb34d3 20%, #4a69ec 95%)"
                }}></div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}