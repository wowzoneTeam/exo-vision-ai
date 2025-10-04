# schemas.py
from pydantic import BaseModel, Field
from typing import List, Dict, Optional


# ----------- Health & Meta -----------
class HealthResponse(BaseModel):
    status: str
    app: str
    model_loaded: bool
    demo: bool
    model_info: Dict


# ----------- Prediction Inputs -----------
class PredictFeatures(BaseModel):
    planet_radius: Optional[float] = None
    planet_mass: Optional[float] = None
    star_radius: Optional[float] = None
    star_mass: Optional[float] = None
    star_teff: Optional[float] = None
    orbital_period: Optional[float] = None
    eq_temp: Optional[float] = None
    transit_depth: Optional[float] = None
    transit_duration: Optional[float] = None
    impact_param: Optional[float] = None


class PredictRequest(BaseModel):
    features: Optional[PredictFeatures] = None
    records: Optional[List[PredictFeatures]] = None


# ----------- Prediction Responses -----------
class PredictResponse(BaseModel):
    ok: bool
    n: int
    label: Optional[str] = None
    confidence: Optional[float] = None
    probabilities: Optional[Dict[str, float]] = None
    results: Optional[List[Dict]] = None
    detail: Optional[str] = None


class PredictUploadResponse(BaseModel):
    ok: bool
    n: int
    labels: List[str]
    probabilities: List[Dict[str, float]]


# ----------- Metrics Models -----------
class MetricsLogRequest(BaseModel):
    latency_ms: Optional[float] = None
    prediction: Optional[str] = None
    true_label: Optional[str] = None


class LiveMetricsResponse(BaseModel):
    count: int
    class_histogram: Dict[str, int]
    rolling_accuracy: Optional[float]
    latency_ms_avg: Optional[float]
