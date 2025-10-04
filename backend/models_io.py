# models_io.py
import os
import json
import warnings
from typing import Tuple, Optional, Dict
from pathlib import Path

import numpy as np
from joblib import load
from pipeline import set_runtime_metadata


class DemoModel:
    """
    نموذج بديل (Demo) يُستخدم لو الموديل الحقيقي مش موجود.
    يولد نتائج عشوائية بنفس بنية الإخراج.
    """
    def __init__(self, classes=None, seed: int = 42):
        self.classes_ = classes or ["CONFIRMED", "CANDIDATE", "FALSE POSITIVE"]
        self._rng = np.random.default_rng(seed)

    def predict(self, X):
        probs = self.predict_proba(X)
        idx = probs.argmax(axis=1)
        return [self.classes_[i] for i in idx]

    def predict_proba(self, X):
        n = len(X)
        probs = self._rng.random((n, len(self.classes_)))
        probs = probs / probs.sum(axis=1, keepdims=True)
        return probs


def load_artifacts(model_path: str, scaler_path: str, meta_path: str) -> Tuple[object, Optional[object], Dict, bool]:
    """
    تحميل الموديل، الـscaler، والملف الوصفي (meta.json).
    ✅ يعالج:
      - اختلاف إصدار scikit-learn أثناء load.
      - غياب أي من الملفات الثلاثة.
      - fallback آمن لموديل تجريبي.
    """
    model = None
    scaler = None
    meta: Dict = {}
    is_demo = False

    mp = Path(model_path)
    sp = Path(scaler_path)
    metap = Path(meta_path)

    # ---- تحميل metadata ----
    if metap.exists():
        try:
            with open(metap, "r", encoding="utf-8") as f:
                meta = json.load(f)
        except Exception as e:
            print(f"⚠️ Failed to load meta.json: {e}")
            meta = {}
    else:
        print(f"⚠️ Meta file not found at {metap}")
        meta = {}

    # ---- إعداد الخصائص العامة ----
    feature_cols = meta.get("feature_columns", [])
    classes = meta.get("classes", ["CONFIRMED", "CANDIDATE", "FALSE POSITIVE"])
    set_runtime_metadata(feature_cols, classes)

    # ---- تحميل الموديل والـscaler ----
    try:
        # تجاهل التحذيرات عن اختلاف الإصدارات
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")

            if mp.exists():
                model = load(str(mp))
                print(f"✅ Model loaded from {mp}")
            else:
                raise FileNotFoundError(f"Model file not found at {mp}")

            if sp.exists():
                scaler = load(str(sp))
                print(f"✅ Scaler loaded from {sp}")
            else:
                print("⚠️ Scaler not found, continuing without it.")

        is_demo = False

    except Exception as e:
        print(f"⚠️ Failed to load real model or scaler: {e}")
        demo_classes = classes or ["CONFIRMED", "CANDIDATE", "FALSE POSITIVE"]
        model = DemoModel(classes=demo_classes)
        scaler = None
        is_demo = True
        print("🚀 Using DemoModel instead.")

    return model, scaler, meta, is_demo


def get_model_info(model, meta: Dict) -> Dict:
    """
    إرجاع معلومات الموديل للواجهة أو الـAPI.
    """
    model_type = type(model).__name__
    classes = getattr(model, "classes_", meta.get("classes", []))
    return {
        "type": model_type,
        "version": meta.get("chosen_model", "v1"),
        "classes": meta.get("classes", list(classes)),
        "feature_columns": meta.get("feature_columns", []),
        "scores": meta.get("scores", {}),
        "best_params": meta.get("best_params", {}),
        "description": meta.get("description", f"{model_type} classifier"),
    }
