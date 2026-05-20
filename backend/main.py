from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import joblib

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Eğitilmiş modeli ve scaler'ı hafızaya yükle
log_model = joblib.load('log_model.pkl')
scaler = joblib.load('scaler.pkl')
model_columns = joblib.load('model_columns.pkl')

columns_to_scale = ['Administrative', 'Administrative_Duration', 'Informational', 
                    'Informational_Duration', 'ProductRelated', 'ProductRelated_Duration', 
                    'BounceRates', 'ExitRates', 'PageValues']

class SessionMetrics(BaseModel):
    PageValues: float
    BounceRates: float
    ExitRates: float
    ProductRelated: float
    ProductRelated_Duration: float

@app.get("/")
def home():
    return {"status": "API aktif, Eğitilmiş Model Kullanımda!"}

@app.post("/predict")
def predict_purchase(data: SessionMetrics):
    input_data = {col: 0.0 for col in model_columns}
    
    input_data['PageValues'] = data.PageValues
    input_data['BounceRates'] = data.BounceRates
    input_data['ExitRates'] = data.ExitRates
    input_data['ProductRelated'] = data.ProductRelated
    input_data['ProductRelated_Duration'] = data.ProductRelated_Duration
    
    input_df = pd.DataFrame([input_data])
    input_df[columns_to_scale] = scaler.transform(input_df[columns_to_scale])
    
    probability = log_model.predict_proba(input_df)[0][1] * 100
    prediction = int(log_model.predict(input_df)[0])
    
    return {
        "purchase_probability": round(probability, 2),
        "prediction": prediction,
        "trigger_popup": probability < 30.0
    }
