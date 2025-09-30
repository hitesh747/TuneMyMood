import React, { useRef, useState } from "react";
import Webcam from "react-webcam";
import { FaMusic, FaCamera, FaYoutube, FaUpload, FaChartBar } from "react-icons/fa";

const API_BASE = "http://localhost:5000";

function YouTubeEmbed({ videoId }) {
  if (!videoId) return null;
  return (
    <iframe
      width="300"
      height="180"
      src={`https://www.youtube.com/embed/${videoId}`}
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen
      title="YouTube player"
      style={{ borderRadius: 10, marginTop: 8 }}
    />
  );
}

export default function Upload({ emotionStats = {}, setEmotionStats, playlist = [], setPlaylist }) {
  const inputRef = useRef();
  const webcamRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [songs, setSongs] = useState([]);
  const [webcamEnabled, setWebcamEnabled] = useState(false);

  const getMostCommonEmotion = () => {
    let max = 0, maxEmotion = null;
    for (const [emo, count] of Object.entries(emotionStats))
      if (count > max) { max = count; maxEmotion = emo; }
    return maxEmotion ? `${maxEmotion} (${max} times)` : "None yet";
  };

  const updateStats = (emotion) => {
    setEmotionStats(prev => ({ ...prev, [emotion]: (prev[emotion] || 0) + 1 }));
  };

  const handleDragOver = (e) => { e.preventDefault(); setDragActive(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setDragActive(false); };
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedImage(e.dataTransfer.files[0]);
      setImgSrc(URL.createObjectURL(e.dataTransfer.files[0]));
      setPrediction(null); setSongs([]);
    }
  };
  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
      setImgSrc(URL.createObjectURL(e.target.files[0]));
      setPrediction(null); setSongs([]);
    }
  };
  const handleClick = () => inputRef.current.click();

  const captureWebcam = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
    setPrediction(null);
    setSongs([]);
    const arr = imageSrc.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    const webcamFile = new File([u8arr], "webcam.jpg", { type: mime });
    setSelectedImage(webcamFile);
  };

  const handleSubmit = async (e) => {
    e && e.stopPropagation();
    if (!selectedImage) return;
    setLoading(true);
    setError(null);
    setPrediction(null);
    setSongs([]);
    const formData = new FormData();
    formData.append("file", selectedImage);
    try {
      const res = await fetch(`${API_BASE}/predict`, { method: "POST", body: formData });
      if (!res.ok) throw new Error("Prediction failed");
      const data = await res.json();
      setPrediction(data.prediction);
      updateStats(data.prediction);

      const musicRes = await fetch(`${API_BASE}/recommend_music`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emotion: data.prediction }),
      });
      const musicData = await musicRes.json();
      const receivedTracks = (musicData.tracks || []).slice(0, 5);
      setSongs(receivedTracks);
    } catch (err) {
      setError("Could not predict. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (e) => {
    e && e.stopPropagation();
    setSelectedImage(null);
    setImgSrc(null);
    setPrediction(null);
    setSongs([]);
    setError(null);
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      width: "100vw",
     background: "linear-gradient(105deg, #f577be 0%, #4a69ec 90%), url('/151092209_10487501.jpg') center center/cover no-repeat",

      fontFamily: "'Quicksand','Segoe UI',sans-serif"
    }}>
      {/* LEFT PANEL - Fixed */}
      <div style={{
        width: 410,
        minWidth: 330,
        maxWidth: 530,
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
        zIndex: 1,
        background: "rgba(255,255,255,0.98)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        boxShadow: "2px 0 15px 0 #bb34d355"
      }}>
        <div style={{
          width: "92%",
          maxWidth: 440,
          height:"80vh",
          marginTop: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{
            fontWeight: 900,
            color: "#9928be",
            fontSize: "1.43rem",
            letterSpacing: "0.08em",
            display: "flex", alignItems: "center", gap: 10, marginBottom: 15
          }}>
            <FaMusic style={{ fontSize: 27, color: "#bb34d3" }} /> Mood to Music
          </div>
          <div className="drag-area"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
            style={{
              padding: "20px 15px",
              border: `2.5px dashed #bb34d3`,
              borderRadius: "1.6em",
              background: dragActive ? "#fbe0fa" : "#f8f5f9",
              minHeight: 98,
              minWidth: 175,
              cursor: "pointer",
              marginBottom: 15
            }}>
            <input
              type="file"
              accept="image/*"
              ref={inputRef}
              style={{ display: "none" }}
              onChange={handleChange}
            />
            {!imgSrc ? (
              <div style={{
                color: "#9933be", fontWeight: 700,
                textAlign: "center"
              }}>
                <FaUpload style={{ fontSize: 22, verticalAlign: "-4px", marginBottom: 3, color: "#bb34d3" }} /><br />
                Upload Photo
                <div style={{ fontWeight: 500, color: "#7b488d", fontSize: "0.96em", marginTop: 6 }}>Drag &amp; drop or click to browse</div>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <img
                  src={imgSrc}
                  alt="Selected"
                  style={{
                    maxWidth: "88px",
                    maxHeight: "88px",
                    margin: "7px auto 2px auto",
                    borderRadius: "10px",
                    boxShadow: "0 2px 9px #c34cb265"
                  }}
                />
                <div style={{ fontSize: 13, color: "#803b99" }}>{selectedImage && selectedImage.name}</div>
                <button style={{
                  background: "#f09", color: "#fff", border: "none", borderRadius: 7,
                  padding: "5px 9px", margin: 6, fontWeight: 700, cursor: "pointer"
                }} onClick={handleRemove}>Remove</button>
                <button style={{
                  background: "#bb34d3", color: "#fff", border: "none", borderRadius: 7,
                  padding: "5px 19px", fontWeight: 700, cursor: "pointer", margin: "6px 0"
                }} onClick={handleSubmit} disabled={loading}>
                  {loading ? "Predicting..." : "Submit"}
                </button>
              </div>
            )}
          </div>
          <span style={{ color: "#8f64c5", fontSize: 13, paddingLeft: 3 }}>or use your webcam</span>
          {!webcamEnabled ? (
            <button
              onClick={e => { e.stopPropagation(); setWebcamEnabled(true); }}
              style={{
                color: "#fff", background: "#bb34d3", borderRadius: "8px", border: "none",
                padding: "9px 17px", fontWeight: 700, fontSize: "1em", cursor: "pointer", marginTop: 13
              }}>
              <FaCamera style={{ verticalAlign: "-3px", marginRight: 6 }} />
              Start Webcam
            </button>
          ) : (
            <>
              <div style={{ margin: "9px 0" }}>
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  width={190}
                  height={135}
                  videoConstraints={{
                    width: 190,
                    height: 135,
                    facingMode: "user"
                  }}
                  style={{ borderRadius: 10, marginBottom: 4, border: "1.7px solid #bb34d3" }}
                />
              </div>
              <button onClick={e => { e.stopPropagation(); captureWebcam(); }}
                style={{
                  marginRight: 9, padding: "7px 17px", background: "#bb34d3",
                  color: "#fff", border: "none", borderRadius: "8px", fontWeight: 700, fontSize: "0.98em", cursor: "pointer"
                }}>
                Capture
              </button>
              <button onClick={e => { e.stopPropagation(); setWebcamEnabled(false); }}
                style={{
                  padding: "7px 13px", background: "#ea347c", color: "#fff",
                  border: "none", borderRadius: "8px", fontWeight: 700, fontSize: "0.98em", cursor: "pointer"
                }}>
                Close
              </button>
            </>
          )}
          {error && (
            <div style={{
              color: "#f09", fontWeight: 600, fontSize: "1.01em", marginTop: 7
            }}>
              {error}
            </div>
          )}
          {prediction && (
            <div style={{
              marginTop: 11, background: "#fff", color: "#a60086",
              fontWeight: 700, borderRadius: 11, padding: "8px 15px", textAlign: "center", fontSize: "1.04em"
            }}>
              Detected emotion: <span style={{ color: "#bb34d3" }}>{prediction}</span>
            </div>
          )}
          <div style={{
            margin: "13px 0 0 0", color: "#7d1dac", fontWeight: 700, fontSize: "1.01rem"
          }}>
            <FaChartBar style={{ verticalAlign: "-2px", marginRight: 5, color: "#b34cb2" }} />
            Most detected emotion: <span style={{ color: "#a60086" }}>{getMostCommonEmotion()}</span>
          </div>
        </div>
      </div>
      {/* RIGHT PANEL - Scrollable */}
      <div style={{
        flex: 1,
        minWidth: 370,
        height: "100vh",
        overflowY: "auto",
        padding: "0 0 0 32px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
	background: "url('/151092209_10487501.jpg') center center/cover no-repeat",
      }}>
        <div style={{
          width: "99%",
          maxWidth: 520,
          marginTop: 30,
          background: "rgba(255,255,255,0.85)",
          borderRadius: "2.5em",
          boxShadow: "0 2px 44px #990f6e18",
          border: "2px solid #bb34d3",
          padding: "36px 36px 24px 36px"
        }}>
          <h3 style={{
            fontWeight: 900, color: "#d32f2f", marginBottom: 18, letterSpacing: "0.03em",
            fontSize: "1.17em", display: "flex", alignItems: "center", gap: 9
          }}>
            <FaYoutube style={{ color: "#e14141", fontSize: 23, verticalAlign: "-5px" }} />
            YouTube Recommended Songs
          </h3>
          <div>
            {songs.length > 0 ? songs.map((s, i) => (
  <div key={i} style={{
    marginBottom: 13,
    padding: 10,
    borderRadius: 10,
    border: "1px solid #bb34d333",
    background: "#f7f4fc",
    color: "#2c085a"
  }}>
    <div style={{ fontWeight: 700, fontSize: "1.05em" }}>
      {s.name}
      <span style={{ fontWeight: 400, color: "#9933be" }}>
        {" "}by {s.artist}
      </span>
    </div>
    <div style={{
      width: "100%",
      margin: "10px 0 0 0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <YouTubeEmbed videoId={s.youtube_videoId} />
      <button
        style={{
          background: "#bb34d3",
          color: "#fff",
          border: "none",
          borderRadius: 7,
          fontWeight: 600,
          fontSize: "1em",
          padding: "4px 13px",
          cursor: "pointer",
          marginTop: 10,
          alignSelf: "center"
        }}
        onClick={() => setPlaylist(prev => [...prev, s])}
      >
        Add to Playlist
      </button>
    </div>
  </div>
)) : (
  <div style={{
    color: "#7d5bac",
    fontWeight: 600,
    fontSize: "1.07em",
    padding: "14px 0",
    opacity: 0.74
  }}>
    No song recommendations yet. Submit an image to get started!
  </div>
)}
          </div>
        </div>
      </div>
    </div>
  );
}