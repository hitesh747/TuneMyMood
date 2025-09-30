from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np

class_names = ['Angry', 'Disgust', 'Fear', 'Happy', 'Neutral', 'Sad', 'Surprise']

model = load_model('baseline_emotion_model.h5')

def predict_emotion(img_path):
    img = image.load_img(img_path, target_size=(48, 48))
    img_arr = image.img_to_array(img) / 255.0
    img_arr = np.expand_dims(img_arr, axis=0)
    preds = model.predict(img_arr)
    emotion = class_names[np.argmax(preds)]
    return emotion