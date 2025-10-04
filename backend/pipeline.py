# pipeline.py
import numpy as np
import pandas as pd
from typing import List, Dict, Tuple, Any

# ---------- Runtime metadata ----------
FEATURE_COLUMNS: List[str] = []
CLASSES: List[str] = []


def set_runtime_metadata(feature_columns: List[str], classes: List[str]):
    """
    تحديث الأعمدة (features) والتصنيفات (classes) في وقت التشغيل
    بناءً على ملف meta.json.
    """
    global FEATURE_COLUMNS, CLASSES
    if feature_columns:
        FEATURE_COLUMNS = list(feature_columns)
    if classes:
        CLASSES = list(classes)
    print(f"📊 Runtime metadata set → Features: {len(FEATURE_COLUMNS)}, Classes: {CLASSES}")


# ---------- Feature Utilities ----------
def ensure_features(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    يضمن وجود كل الأعمدة المطلوبة ويحسب اشتقاقات فيزيائية بسيطة لو مش موجودة.
    """
    f = dict(features)

    # اشتقاق تلقائي: transit_depth_calc ≈ (planet_radius / star_radius)^2
    if "transit_depth_calc" not in f:
        pr = f.get("planet_radius")
        sr = f.get("star_radius")
        if pr and sr and float(sr) != 0:
            try:
                f["transit_depth_calc"] = round((float(pr) / float(sr)) ** 2, 6)
            except Exception:
                f["transit_depth_calc"] = None
        else:
            f["transit_depth_calc"] = None

    # تأكد من وجود كل feature من meta.json حتى لو فاضي
    for col in FEATURE_COLUMNS:
        f.setdefault(col, None)

    return f


def prepare_features(df: pd.DataFrame) -> pd.DataFrame:
    """
    يحضّر DataFrame بنفس ترتيب FEATURE_COLUMNS مع أسماء الأعمدة الأصلية
    لتفادي تحذير "X does not have valid feature names".
    """
    if not FEATURE_COLUMNS:
        # fallback لو meta مش موجودة
        numeric_df = df.select_dtypes(include=["number"]).copy()
        if numeric_df.empty:
            raise ValueError("❌ No numeric features found in the input data.")
        return numeric_df.fillna(0)

    # ترتيب الأعمدة
    X_df = df.reindex(columns=FEATURE_COLUMNS, fill_value=0)

    # تأكد إن كل الأعمدة أرقام (float)
    for c in X_df.columns:
        X_df[c] = pd.to_numeric(X_df[c], errors="coerce").fillna(0.0)

    return X_df


# ---------- Prediction Functions ----------
def predict_single(X: pd.DataFrame, model, scaler=None) -> Tuple[str, Dict[str, float]]:
    """
    يتنبأ بعينة واحدة (ويعيد التصنيف والاحتمالات).
    """
    if scaler is not None:
        try:
            X_scaled = pd.DataFrame(
                scaler.transform(X),
                columns=X.columns
            )
        except Exception as e:
            print(f"⚠️ Scaler transform failed: {e}")
            X_scaled = X
    else:
        X_scaled = X

    # الحصول على الاحتمالات
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(X_scaled)[0]
    else:
        k = len(CLASSES) if CLASSES else 3
        proba = np.ones(k) / k

    # تحويل النتيجة لتصنيف واحتمالات مفهومة
    if CLASSES:
        label = CLASSES[int(np.argmax(proba))]
        probs = {CLASSES[i]: float(proba[i]) for i in range(len(proba))}
    else:
        label = str(int(np.argmax(proba)))
        probs = {str(i): float(p) for i, p in enumerate(proba)}

    return label, probs


def predict_batch(X: pd.DataFrame, model, scaler=None) -> List[Dict[str, Any]]:
    """
    يتنبأ على مجموعة بيانات دفعة واحدة (batch).
    """
    if scaler is not None:
        try:
            X_scaled = pd.DataFrame(
                scaler.transform(X),
                columns=X.columns
            )
        except Exception as e:
            print(f"⚠️ Scaler transform failed in batch: {e}")
            X_scaled = X
    else:
        X_scaled = X

    # الحصول على احتمالات
    if hasattr(model, "predict_proba"):
        P = model.predict_proba(X_scaled)
    else:
        k = len(CLASSES) if CLASSES else 3
        P = np.ones((X_scaled.shape[0], k)) / k

    results = []
    for i, row_p in enumerate(P):
        if CLASSES:
            label = CLASSES[int(np.argmax(row_p))]
            probs = {CLASSES[j]: float(row_p[j]) for j in range(len(row_p))}
        else:
            idx = int(np.argmax(row_p))
            label = str(idx)
            probs = {str(j): float(row_p[j]) for j in range(len(row_p))}
        results.append({
            "row_index": i,
            "label": label,
            "probabilities": probs
        })

    return results
