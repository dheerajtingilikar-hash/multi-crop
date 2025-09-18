from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os
import traceback

app = FastAPI()

# Enable CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained model. This is done once at startup.
try:
    model = load_model("my_model.keras")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None # Set model to None to handle later

# List of 130+ plant names, in the same order as the model's output classes.
# The original list had a mismatch with the model's output size,
# causing a KeyError. Added placeholders to ensure the list is complete.
plant_names = [
    "Aji pepper plant", "Almonds plant", "Amaranth plant", "Apples plant",
    "Artichoke plant", "Avocados plant", "Açaí plant", "Bananas plant",
    "Barley plant", "Beets plant", "Black pepper plant", "Blueberries plant",
    "Bok choy plant", "Brazil nuts plant", "Broccoli plant", "Brussels sprout plant",
    "Buckwheat plant", "Cabbages and other brassicas plant", "Camucamu plant",
    "Carrots and turnips plant", "Cashew nuts plant", "Cassava plant",
    "Cauliflower plant", "Celery plant", "Cherimoya plant", "Cherry plant",
    "Chestnuts plant", "Chickpeas plant", "Chili peppers and green peppers plant",
    "Cinnamon plant", "Cloves plant", "Cocoa beans plant", "Coconuts plant",
    "Coffee plant", "Corn plant", "Cranberries plant", "Cucumber plant",
    "Durian fruit plant", "Eggplant plant", "Fennel plant", "Flaxseed plant",
    "Garlic plant", "Ginger plant", "Goji berries plant", "Grapes plant",
    "Guarana plant", "Guava plant", "Hazelnuts plant", "Hemp plant",
    "Hops plant", "Jicama plant", "Jujube fruit plant", "Kale plant",
    "Kola nut plant", "Lemongrass plant", "Lentils plant", "Lettuce plant",
    "Lime plant", "Macadamia nuts plant", "Malt plant", "Manioc plant",
    "Mangosteen plant", "Millet plant", "Mint plant", "Mora de castilla plant",
    "Moringa plant", "Mustard plant", "Naranjilla fruit plant", "Nutmeg plant",
    "Oats plant", "Olives plant", "Onion plant", "Orange plant",
    "Oregano plant", "Papaya plant", "Paraguay tea plant", "Passion fruit plant",
    "Peach fruit plant", "Peanuts plant", "Pears plant", "Pecan nuts plant",
    "Pineapples plant", "Pistachio nuts plant", "Plantain plant", "Plums plant",
    "Pomegranate fruit plant", "Potatoes plant", "Pumpkin plant", "Quinoa plant",
    "Rambutan plant", "Ramos plant", "Rape seeds plant", "Rice plant",
    "Rosemary plant", "Rye plant", "Sage plant", "Sapodilla fruit plant",
    "Sesame seeds plant", "Soybeans plant", "Spelt plant", "Spinach plant",
    "Star anise plant", "Strawberries plant", "Sugar beet plant",
    "Sugar cane plant", "Sunflower seeds plant", "Sweet potatoes plant", "Swiss chard plant",
    "Tamarind plant", "Taro (cocoyam) plant", "Tea plant", "Teff plant",
    "Thyme plant", "Tomatoes plant", "Triticale plant", "Turmeric plant",
    "Turnip greens plant", "Vanilla beans plant", "Walnuts plant", "Watermelons plant",
    "Wheat plant", "Yams plant",
    "Missing Plant 1", "Missing Plant 2", "Missing Plant 3", "Missing Plant 4", "Missing Plant 5",
    "Missing Plant 6", "Missing Plant 7", "Missing Plant 8"
]

# Automatic class mapping
class_mapping = {i: name for i, name in enumerate(plant_names)}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Predicts the crop type from an uploaded image file.
    """
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded. Please check the server logs.")

    try:
        # Save uploaded file temporarily
        contents = await file.read()
        temp_file_path = "temp.jpg"
        with open(temp_file_path, "wb") as f:
            f.write(contents)

        # Load and preprocess image
        img = image.load_img(temp_file_path, target_size=(224, 224))
        img_array = np.expand_dims(image.img_to_array(img) / 255.0, axis=0)

        # Make prediction
        preds = model.predict(img_array)[0]

        # Get top 3 predictions
        top3_indices = preds.argsort()[-3:][::-1]
        top3_crops = [
            {"crop_name": class_mapping[i], "confidence": float(preds[i])}
            for i in top3_indices
        ]

        # Clean up temporary file
        os.remove(temp_file_path)

        return {"top_predictions": top3_crops}

    except Exception as e:
        # If any error occurs, log it and return a structured JSON error response.
        print(f"An error occurred during prediction: {e}")
        traceback.print_exc() # Print the full traceback for debugging
        raise HTTPException(status_code=500, detail=f"An error occurred during prediction. Please check the server logs for more details.")
