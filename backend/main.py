# main.py
import os
import io
import time
from pathlib import Path
from collections import defaultdict
from contextlib import asynccontextmanager
from typing import Dict, List

import pandas as pd
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from models_io import load_artifacts, get_model_info
from pipeline import (
    FEATURE_COLUMNS,
    CLASSES,
    set_runtime_metadata,
    ensure_features,
    prepare_features,
    predict_single,
    predict_batch,
)
from schemas import (
    HealthResponse,
    PredictRequest,
    PredictResponse,
    PredictUploadResponse,
    LiveMetricsResponse,
    MetricsLogRequest,
)

# ---------------- ENV & PATHS ----------------
BASE_DIR = Path(__file__).resolve().parent  # /backend
load_dotenv(dotenv_path=BASE_DIR / ".env")

APP_NAME = os.getenv("APP_NAME", "ExoVision AI")
PORT = int(os.getenv("PORT", "5000"))

# مسارات الموديل نسبية لجذر backend
MODEL_PATH  = str((BASE_DIR / os.getenv("MODEL_PATH",  "models/best_model.joblib")).resolve())
SCALER_PATH = str((BASE_DIR / os.getenv("SCALER_PATH", "models/scaler.joblib")).resolve())
META_PATH   = str((BASE_DIR / os.getenv("META_PATH",   "models/model_meta.json")).resolve())

_env_cors = os.getenv(
    "CORS_ALLOW_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,"
    "http://localhost:4200,http://127.0.0.1:4200,"
    "http://192.168.1.27:3000,*"
)
CORS_ORIGS = [o.strip() for o in _env_cors.split(",") if o.strip()]

# ---------------- APP STATE ----------------
class AppState:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.is_demo = True
        self.model_info: Dict = {}
        self.meta: Dict = {}
        self.metrics = {
            "count": 0,
            "class_histogram": defaultdict(int),
            "latencies": [],
            "rolling_acc_buffer": [],
        }

app_state = AppState()

# ---------------- INPUT NORMALIZATION ----------------
CANON_MAP = {
    "orbitalperiod": "orbital_period",
    "orbital_period": "orbital_period",
    "period": "orbital_period",

    "planetradius": "planet_radius",
    "planet_radius": "planet_radius",
    "prad": "planet_radius",

    "starradius": "star_radius",
    "star_radius": "star_radius",

    "starmass": "star_mass",
    "star_mass": "star_mass",

    "starteff": "star_teff",
    "star_teff": "star_teff",

    "eqtemp": "eq_temp",
    "eq_temp": "eq_temp",

    "transitdepth": "transit_depth",
    "transit_depth": "transit_depth",

    "transit_depth_calc": "transit_depth_calc",
}

def normalize_keys(d: Dict) -> Dict:
    out = {}
    for k, v in (d or {}).items():
        kk = k.replace("-", "").replace("_", "").lower()
        out[CANON_MAP.get(kk, k)] = v
    return out

def _log_metrics(predictions: List[str], latency_ms: float):
    if latency_ms:
        app_state.metrics["latencies"].append(float(latency_ms))
        app_state.metrics["latencies"] = app_state.metrics["latencies"][-500:]
    for p in predictions:
        app_state.metrics["class_histogram"][p] += 1
        app_state.metrics["count"] += 1

# ---------------- LIFESPAN ----------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🔧 Loading artifacts...")
    print(f"  MODEL_PATH  = {MODEL_PATH}")
    print(f"  SCALER_PATH = {SCALER_PATH}")
    print(f"  META_PATH   = {META_PATH}")

    model, scaler, meta, is_demo = load_artifacts(
        model_path=MODEL_PATH, scaler_path=SCALER_PATH, meta_path=META_PATH
    )
    app_state.model = model
    app_state.scaler = scaler
    app_state.meta = meta or {}
    app_state.is_demo = is_demo

    feature_cols = (meta or {}).get("feature_columns", [])
    classes = (meta or {}).get("classes", [])
    set_runtime_metadata(feature_columns=feature_cols, classes=classes)
    app_state.model_info = get_model_info(model, meta)

    print("✅ Artifacts loaded. Ready to serve.")
    yield

app = FastAPI(
    title=f"{APP_NAME} API",
    version="1.0.0",
    lifespan=lifespan,
)

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if CORS_ORIGS == ["*"] else CORS_ORIGS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- ROUTES ----------------
@app.get("/")
def root():
    return {"ok": True, "service": APP_NAME, "docs": "/docs", "health": "/api/health"}

@app.get("/api/health", response_model=HealthResponse)
async def health():
    return HealthResponse(
        status="ok",
        app=APP_NAME,
        model_loaded=app_state.model is not None,
        demo=app_state.is_demo,
        model_info=app_state.model_info,
    )

@app.post("/api/predict", response_model=PredictResponse)
async def predict(req: PredictRequest):
    if app_state.model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")

    t0 = time.perf_counter()

    # Single record
    if req.features:
        f = ensure_features(normalize_keys(req.features.model_dump()))
        df = pd.DataFrame([f])
        X = prepare_features(df)
        label, proba = predict_single(X, app_state.model, app_state.scaler)
        elapsed = (time.perf_counter() - t0) * 1000
        _log_metrics([label], elapsed)

        # ✅ Return simplified format for frontend
        return {
            "ok": True,
            "n": 1,
            "label": label,
            "confidence": float(max(proba.values())),
            "probabilities": proba,
            "detail": "single"
        }

    # Batch mode
    elif req.records:
        rows = [ensure_features(normalize_keys(r.model_dump())) for r in req.records]
        df = pd.DataFrame(rows)
        X = prepare_features(df)
        results = predict_batch(X, app_state.model, app_state.scaler)
        elapsed = (time.perf_counter() - t0) * 1000
        labels = [r["label"] for r in results]
        _log_metrics(labels, elapsed)

        return {
            "ok": True,
            "n": len(results),
            "results": results,
            "detail": "batch"
        }

    else:
        raise HTTPException(status_code=400, detail="Provide 'features' or 'records'")


@app.post("/api/predict/upload", response_model=PredictUploadResponse)
async def predict_upload(file: UploadFile = File(...)):
    if app_state.model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    if not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Please upload a CSV file")

    content = await file.read()
    try:
        raw_df = pd.read_csv(io.BytesIO(content))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid CSV: {e}")

    records = [normalize_keys(rec) for rec in raw_df.to_dict(orient="records")]
    df = pd.DataFrame([ensure_features(r) for r in records])
    X = prepare_features(df)
    results = predict_batch(X, app_state.model, app_state.scaler)
    labels = [r["label"] for r in results]
    probs = [r["probabilities"] for r in results]
    _log_metrics(labels, 0.0)
    return PredictUploadResponse(ok=True, n=len(labels), labels=labels, probabilities=probs)

@app.post("/api/metrics/log")
async def metrics_log(payload: MetricsLogRequest):
    if payload.latency_ms is not None:
        app_state.metrics["latencies"].append(float(payload.latency_ms))
        app_state.metrics["latencies"] = app_state.metrics["latencies"][-500:]
    if payload.prediction:
        app_state.metrics["class_histogram"][payload.prediction] += 1
        app_state.metrics["count"] += 1
    if payload.true_label is not None:
        app_state.metrics["rolling_acc_buffer"].append(
            1.0 if payload.true_label == payload.prediction else 0.0
        )
        app_state.metrics["rolling_acc_buffer"] = app_state.metrics["rolling_acc_buffer"][-200:]
    return JSONResponse({"ok": True})

@app.get("/api/metrics/live", response_model=LiveMetricsResponse)
async def metrics_live():
    latencies = app_state.metrics["latencies"]
    avg_latency = sum(latencies) / len(latencies) if latencies else 0.0
    rolling = app_state.metrics["rolling_acc_buffer"]
    rolling_accuracy = sum(rolling) / len(rolling) if rolling else None
    return LiveMetricsResponse(
        count=app_state.metrics["count"],
        class_histogram=dict(app_state.metrics["class_histogram"]),
        rolling_accuracy=round(rolling_accuracy, 4) if rolling_accuracy is not None else None,
        latency_ms_avg=round(avg_latency, 2),
    )

@app.get("/api/schema")
async def get_schema():
    return app.openapi()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=PORT)
