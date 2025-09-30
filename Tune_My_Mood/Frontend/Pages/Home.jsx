import React from "react";
import { FaMusic } from "react-icons/fa";

export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "url('/151092209_10487501.jpg') center center/cover no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.98)",
        borderRadius: "2em",
        boxShadow: "0 2px 36px #af12a933",
        minWidth: 340,
        maxWidth: 470,
        width: "96vw",
        padding: "38px 32px 33px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "2.5px solid #bb34d3"
      }}>
        <FaMusic style={{ fontSize: 48, color: "#bb34d3", marginBottom: 8 }} />
        <h1 style={{
          fontWeight: 900,
          color: "#9928be",
          fontSize: "2.2rem",
          textShadow: "0 3px 18px #e147c644",
          margin: "7px 0 7px 0"
        }}>
          TuneMyMood
        </h1>
        <h2 style={{
          fontWeight: 400,
          fontSize: "1.18rem",
          color: "#5a396a",
          opacity: 0.95,
          margin: "0 0 20px 0"
        }}>
          Let your emotions pick the next track
        </h2>
        <div style={{
          borderRadius: 20,
          background: "#f8f5f9",
          padding: "28px 19px 19px 19px",
          margin: "0 0 10px 0",
          width: "100%",
          boxShadow: "0 1px 7px #bb34d333"
        }}>
          <ul style={{
            fontSize: "1.02rem",
            color: "#7b488d",
            paddingLeft: 0,
            lineHeight: 1.8,
            listStyle: "none",
            fontWeight: 500
          }}>
            <li style={{ marginBottom: 13 }}>🎤 Detect your mood from a photo or webcam instantly</li>
            <li style={{ marginBottom: 13 }}>🎧 Get custom Youtube track recommendations for each mood</li>
            <li style={{ marginBottom: 13 }}>🎼 One-click music preview and open song in Yotube</li>
            <li>📊 Tracks & displays your most frequent mood</li>
          </ul>
        </div>
        <div style={{
          marginTop: 18,
          color: "#bb34d3",
          fontWeight: 700,
          fontSize: "1.10rem",
          textShadow: "0 0 9px #bb34d344"
        }}>
          Start on "Upload & Recommend" to let your feelings steer your playlist!
        </div>
      </div>
    </div>
  );
}