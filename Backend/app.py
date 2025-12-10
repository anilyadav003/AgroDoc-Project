from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from predict import predict
import shutil
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DISEASE_INFO = {
    "tomato_healthy_leaf": {
        "disease": "Healthy Leaf",
        "fertilizer": "No fertilizer required",
        "dosage": "N/A",
        "solution": "Your crop is healthy.",
        "prevention": "Continue normal care."
    },
    "tomato_leaf_blight": {
        "disease": "Tomato Leaf Blight",
        "fertilizer": "Mancozeb 75% WP",
        "dosage": "600 g per acre mixed with 200 L of water",
        "solution": "Spray Mancozeb every 7 days.",
        "prevention": "Avoid overhead watering, remove infected leaves."
    },
    "tomato_leaf_curl": {
        "disease": "Tomato Leaf Curl Virus (TLCV)",
        "fertilizer": "Neem Oil or Imidacloprid 17.8% SL",
        "dosage": "50 ml Neem oil per liter OR 80 ml Imidacloprid per acre",
        "solution": "Control whiteflies using sticky traps.",
        "prevention": "Use mulch, protect from whiteflies, use clean seeds."
    }
}

@app.post("/predict")
async def predict_route(file: UploadFile = File(...)):
    temp_path = "temp_image.jpg"

    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    label = predict(temp_path)

    os.remove(temp_path)

    response = DISEASE_INFO.get(label)

    return {
        "prediction": label,
        "details": response
    }
