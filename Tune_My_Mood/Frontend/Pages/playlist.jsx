import React from "react";
import { FaYoutube, FaTrash } from "react-icons/fa";

function YouTubeEmbed({ videoId }) {
  if (!videoId) return null;
  return (
    <iframe
      width="320"
      height="180"
      src={`https://www.youtube.com/embed/${videoId}`}
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen
      title="YouTube player"
      style={{ display: "block", marginTop: 12, borderRadius: 12 }}
    />
  );
}

export default function Playlist({ playlist, setPlaylist }) {
  const handleRemove = (idx) => setPlaylist(pl => pl.filter((_, i) => i !== idx));
  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "url('/151092209_10487501.jpg') center center/cover no-repeat",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{
        minWidth: 480,
        minHeight: 220,
        maxWidth: 700,
        background: "rgba(255,255,255,0.99)",
        borderRadius: "1.9em",
        boxShadow: "0 4px 34px 0 #bb34d360",
        padding: "48px 42px",
        border: "2.5px solid #bb34d3",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <h2 style={{ color: "#db2222", fontWeight: 900, fontSize: "1.6rem", marginBottom: 18, letterSpacing: 1 }}>
          <FaYoutube style={{ marginRight: 12 }} />
          My Playlist (YouTube)
        </h2>
        {playlist.length === 0 ? (
          <div style={{ color: "#888", fontSize: "1.18em", marginTop: 18 }}>
            No songs added yet.
          </div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "100%" }}>
            {playlist.map((track, idx) => (
              <li key={idx} style={{
                padding: "18px 12px", marginBottom: 22,
                borderRadius: 17, background: "#f8eafb",
                display: "flex", alignItems: "center",
                gap: 18
              }}>
                <div>
                  <span style={{ fontWeight: 700, color: "#7b488d", fontSize: "1.14em" }}>{track.name}</span>
                  <span style={{ color: "#4a69ec", marginLeft: 11, fontWeight: 500 }}>by {track.artist}</span>
                  <YouTubeEmbed videoId={track.youtube_videoId} />
                </div>
                <button style={{
                  fontSize: 18, color: "#ff5050", background: "none", border: "none",
                  cursor: "pointer", fontWeight: 700, marginLeft: 18
                }} onClick={() => handleRemove(idx)}>
                  <FaTrash />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}