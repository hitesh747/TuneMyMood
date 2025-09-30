from flask import Flask, request, jsonify
from flask_cors import CORS
from keras.models import load_model
from PIL import Image
import numpy as np
import requests

# --- CONFIG ---
MODEL_FILENAME = "baseline_emotion_model.h5"
IMAGE_SIZE = (48, 48)
CLASSES = ["angry", "disgust", "fear", "happy", "sad", "surprise", "neutral"]
IS_GRAYSCALE = False  # Set True if your model expects grayscale images
YOUTUBE_API_KEY = "AIzaSyD4bxl0lhtOHYP5mQseFbHLp9kSHpjK2gY"  # <-- your key

# --- Load Model ---
model = load_model(MODEL_FILENAME)
app = Flask(__name__)
CORS(app)

# --- Image Preprocessing ---
def preprocess_image(file):
    img = Image.open(file)
    if IS_GRAYSCALE:
        img = img.convert('L')
        arr = np.array(img.resize(IMAGE_SIZE)) / 255.0
        arr = arr.reshape(1, IMAGE_SIZE[0], IMAGE_SIZE[1], 1)
    else:
        img = img.convert('RGB')
        arr = np.array(img.resize(IMAGE_SIZE)) / 255.0
        arr = arr.reshape(1, IMAGE_SIZE[0], IMAGE_SIZE[1], 3)
    return arr

@app.route('/predict', methods=['POST'])
def predict():
    file = request.files['file']
    arr = preprocess_image(file)
    preds = model.predict(arr)
    class_idx = int(np.argmax(preds))
    label = CLASSES[class_idx]
    return jsonify({'prediction': label})

@app.route('/recommend_music', methods=['POST'])
def recommend_music():
    try:
        data = request.get_json()
        emotion = data.get("emotion", "happy")

        # Song-focused queries
        queries = [
            f"{emotion} mood official audio",
            f"{emotion} mood lyrics",
            f"{emotion} mood official music video",
            f"{emotion} mood hit song",
            f"{emotion} mood best track",
        ]
        tracks = []
        for q in queries:
            url = "https://www.googleapis.com/youtube/v3/search"
            params = {
                'part': 'snippet',
                'q': q,
                'type': 'video',
                'maxResults': 4,
                'videoCategoryId': '10',  # Music category
                'key': YOUTUBE_API_KEY
            }
            response = requests.get(url, params=params)
            result = response.json()
            for item in result.get("items", []):
                video_id = item["id"]["videoId"]
                title = item["snippet"]["title"]
                channel = item["snippet"]["channelTitle"]
                # Basic filtering to avoid movies, webseries, trailers
                skip_keywords = [
                    "trailer", "scene", "episode", "review",
                    "webseries", "web series", "originals",
                    "behind the scenes", "promo", "teaser", "full movie"
                ]
                if any(word in title.lower() for word in skip_keywords):
                    continue
                tracks.append({
                    "name": title,
                    "artist": channel,
                    "youtube_videoId": video_id
                })
        # Remove duplicates, return max 5
        seen = set()
        final_tracks = []
        for t in tracks:
            if t["youtube_videoId"] not in seen:
                final_tracks.append(t)
                seen.add(t["youtube_videoId"])
            if len(final_tracks) == 5:
                break
        return jsonify({"tracks": final_tracks})
    except Exception as e:
        print("[ERROR in /recommend_music]", e)
        return jsonify({"tracks": [], "error": str(e)}), 500
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)