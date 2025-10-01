# 🎵 TuneMyMood – Tune Into Your Emotions

 

> “Music expresses that which cannot be said and on which it is impossible to be silent.” – Victor Hugo  

---

## 🌟 Project Overview  

TuneMyMood is a **real-time emotion detection & music recommendation app**. Using your webcam or uploaded photos, it detects your current emotion and curates Spotify playlists tailored to your mood.  

🎯 **Why TuneMyMood?**  
- Bridge **AI + Music** for personalized emotional experiences.  
- Fast, lightweight.  
- Full-track Youtube playback for users. 

---

## 💡 Key Features  

| Feature | Description |
|---------|-------------|
| 🤖 **Emotion Detection** | CNN trained on FER2013 detects 7 emotions: Happy, Sad, Angry, Fear, Surprise, Disgust, Neutral |
| 📷 **Webcam & Image Upload** | Real-time emotion detection or static image prediction |
| 🎶 **Spotify Integration** | Curated playlists per emotion with full-track playback |
| 🌙 **Dark/Light Mode** | Toggle with a top-right moon icon |
| ✨ **Animations & UX** | Smooth transitions, emoji display, and responsive layout |
| ⚡ **Optimized Performance** | Prediction smoothing, minimal API calls, low latency |

'''

## 🚀 Folder Structure  

```
TuneMyMood/
├── Backend/
│   ├── app.py
│   ├── baseline_model.py
│   ├── predict_emotion.py
│   ├── requirements.txt
│   └── spotify_utils.py
├── docs/
│   ├── dataset_source.md
│   ├── emotion_classes.md
│   └── preprocessing.md
├── Frontend/
│   ├── Pages/
│   ├── App.js
│   ├── App.css
│   └── package.json
├── ML/
│   └── raw/
└── README.md
```
## 🎬 Demo  


1. Open the app: `python backend/app.py` and `npm run dev frontend`
2. Select **Webcam** or **Upload Image**  
3. Watch your **emoji + detected emotion** appear  
4. Enjoy **Spotify playlists tailored to your mood**  

---

## 🛠 Installation  

```bash
git clone <repo_url>
cd TuneMyMood
pip install -r requirements.txt
python backend/app.py
npm run dev frontend/
🎨 Workflow Diagram
mathematica
Copy code
User Input (Webcam / Image)
        │
        ▼
  Face Detection (OpenCV Haar)
        │
        ▼
Emotion Prediction (CNN - FER2013)
        │
        ▼
Spotify Playlist Recommendation
        │
        ▼
Emoji + Playlist Display + Full-Track Audio + Video Playback

Error handling: no face, multiple faces, invalid image, or API down.

Future improvements: multi-face detection, personalized playlist suggestions, extended analytics.
