from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from azure.ai.vision.imageanalysis import ImageAnalysisClient
from azure.ai.vision.imageanalysis.models import VisualFeatures
from azure.core.credentials import AzureKeyCredential
from dotenv import load_dotenv
import os

load_dotenv()
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

vision_client = ImageAnalysisClient(
    endpoint=os.getenv("VISION_ENDPOINT"),
    credential=AzureKeyCredential(os.getenv("VISION_KEY"))
)

@app.get("/")
def home():
    return {"message": "Drishya Vision API is running"}

@app.post("/api/ocr")
async def ocr_image(file: UploadFile):
    image_bytes = await file.read()
    result = vision_client.analyze(
        image_data=image_bytes,
        visual_features=[VisualFeatures.READ]
    )
    text = ""
    if result.read:
        for block in result.read.blocks:
            for line in block.lines:
                text += line.text + "\n"
    return {"text": text.strip()}