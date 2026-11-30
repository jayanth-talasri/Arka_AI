from pathlib import Path
import joblib
from tensorflow.keras.models import load_model

MODEL_DIR = Path(__file__).resolve().parent.parent / "training" / "model"

MODEL = load_model(MODEL_DIR / "Solar_lstm.keras")

SCALER_X = joblib.load(MODEL_DIR / "scaler_x.pkl")
SCALER_Y = joblib.load(MODEL_DIR / "scaler_y.pkl")

print("\n==============================")
print("SCALER FEATURES")

if hasattr(SCALER_X, "feature_names_in_"):
    print(SCALER_X.feature_names_in_)
else:
    print("No feature names stored")

print("==============================\n")
