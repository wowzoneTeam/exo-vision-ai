import pytest
from fastapi.testclient import TestClient
from main import app


client = TestClient(app)


def test_health_endpoint():
    """Test health check returns proper JSON."""
    response = client.get("/api/health")
    assert response.status_code == 200

    data = response.json()
    assert "status" in data
    assert "model_loaded" in data
    assert "demo" in data
    assert "model_info" in data
    assert data["status"] == "healthy"


def test_predict_endpoint():
    """Test prediction endpoint validates schema and returns probabilities."""
    payload = {
        "features": {
            "orbital_period": 10.5,
            "planet_radius": 1.2,
            "star_radius": 0.9,
            "star_mass": 0.95,
            "star_teff": 5600,
            "eq_temp": 800,
            "transit_depth": 0.0025,
            "transit_duration": 2.1,
            "impact_param": 0.3
        }
    }

    response = client.post("/api/predict", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert "label" in data
    assert "probabilities" in data
    assert "explain" in data
    assert "meta" in data

    probs = data["probabilities"]
    prob_sum = sum(probs.values())
    assert abs(prob_sum - 1.0) < 0.01


def test_predict_invalid_features():
    """Test prediction with invalid features returns error."""
    payload = {
        "features": {
            "orbital_period": -10.5,
            "planet_radius": 1.2,
            "star_radius": 0.9,
            "star_mass": 0.95,
            "star_teff": 5600,
            "eq_temp": 800
        }
    }

    response = client.post("/api/predict", json=payload)
    assert response.status_code == 422


def test_live_metrics_endpoint():
    """Test live metrics endpoint."""
    response = client.get("/api/metrics/live")
    assert response.status_code == 200

    data = response.json()
    assert "count" in data
    assert "class_histogram" in data
    assert "latency_ms_avg" in data
