import React, { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Playlist from "./pages/Playlist";
import MoodStats from "./pages/MoodStats";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  const [emotionStats, setEmotionStats] = useState({});
  const [playlist, setPlaylist] = useState([]);
  return (
    <BrowserRouter>
      <nav style={{
        display: "flex", justifyContent: "center", alignItems: "center",
        fontSize: "1.1rem", padding: 11, background: "#23203abd",
        borderBottom: "2.5px solid #bb34d3", gap: 32, zIndex: 99
      }}>
        <NavLink to="/" style={({ isActive }) => ({
          color: isActive ? "#bb34d3" : "#242", textDecoration: "none",
          fontWeight: 700, letterSpacing: "0.04em"
        })} end>Home</NavLink>
        <NavLink to="/upload" style={({ isActive }) => ({
          color: isActive ? "#bb34d3" : "#242", textDecoration: "none",
          fontWeight: 700, letterSpacing: "0.04em"
        })}>Upload & Recommend</NavLink>
        <NavLink to="/playlist" style={({ isActive }) => ({
          color: isActive ? "#bb34d3" : "#242", textDecoration: "none",
          fontWeight: 700, letterSpacing: "0.04em"
        })}>Playlist</NavLink>
        <NavLink to="/stats" style={({ isActive }) => ({
          color: isActive ? "#bb34d3" : "#242", textDecoration: "none",
          fontWeight: 700, letterSpacing: "0.04em"
        })}>Mood Stats</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({
          color: isActive ? "#bb34d3" : "#242", textDecoration: "none",
          fontWeight: 700, letterSpacing: "0.04em"
        })}>About</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload emotionStats={emotionStats} setEmotionStats={setEmotionStats} playlist={playlist} setPlaylist={setPlaylist} />} />
        <Route path="/playlist" element={<Playlist playlist={playlist} setPlaylist={setPlaylist} />} />
        <Route path="/stats" element={<MoodStats emotionStats={emotionStats} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}