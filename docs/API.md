# API Documentation

ExoVision AI Backend API Reference

**Base URL**: `http://localhost:8000`

## Table of Contents
1. [Health Check](#health-check)
2. [Single Prediction](#single-prediction)
3. [Batch Prediction](#batch-prediction)
4. [Live Metrics](#live-metrics)
5. [Log Metrics](#log-metrics)
6. [OpenAPI Schema](#openapi-schema)

---

## Health Check

Check the backend health and model status.

### `GET /api/health`

**Response**:
```json
{
  "status": "healthy",
  "model_loaded": true,
  "demo": false,
  "model_info": {
    "type": "RandomForestClassifier",
    "version": "v1",
    "classes": ["CONFIRMED", "CANDIDATE", "FALSE POSITIVE"],
    "description": "Production RandomForestClassifier classifier"
  }
}
```

**Fields**:
- `status` (string): Health status ("healthy" or "unhealthy")
- `model_loaded` (boolean): Whether real model artifacts are loaded
- `demo` (boolean): Whether running in demo mode
- `model_info` (object): Model metadata

---

## Single Prediction

Classify a single exoplanet candidate.

### `POST /api/predict`

**Request Body**:
```json
{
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
```

**Required Features**:
- `orbital_period` (float): Orbital period in days (> 0)
- `planet_radius` (float): Planet radius in Earth radii (> 0)
- `star_radius` (float): Star radius in solar radii (> 0)
- `star_mass` (float): Star mass in solar masses (> 0)
- `star_teff` (float): Stellar effective temperature in K (> 0)
- `eq_temp` (float): Equilibrium temperature in K (> 0)

**Optional Features**:
- `transit_depth` (float): Transit depth (≥ 0)
- `transit_duration` (float): Transit duration in hours (≥ 0)
- `impact_param` (float): Impact parameter (0-1)

**Response**:
```json
{
  "label": "CONFIRMED",
  "probabilities": {
    "CONFIRMED": 0.81,
    "CANDIDATE": 0.15,
    "FALSE POSITIVE": 0.04
  },
  "explain": {
    "feature_importance": [
      {
        "feature": "orbital_period",
        "importance": 0.28
      },
      {
        "feature": "transit_depth",
        "importance": 0.22
      },
      {
        "feature": "planet_radius",
        "importance": 0.18
      }
    ]
  },
  "meta": {
    "model_version": "v1",
    "demo": false
  }
}
```

**Error Response** (422):
```json
{
  "detail": [
    {
      "loc": ["body", "features", "orbital_period"],
      "msg": "Must be positive",
      "type": "value_error"
    }
  ]
}
```

---

## Batch Prediction

Process multiple candidates from a CSV file.

### `POST /api/predict-batch`

**Request**:
- Content-Type: `multipart/form-data`
- Body: CSV file with columns matching feature names

**CSV Format**:
```csv
orbital_period,planet_radius,star_radius,star_mass,star_teff,eq_temp,transit_depth,transit_duration,impact_param
10.5,1.2,0.9,0.95,5600,800,0.0025,2.1,0.3
15.2,2.1,1.1,1.05,5800,1000,0.003,2.5,0.4
```

**Response**:
```json
{
  "results": [
    {
      "row_index": 0,
      "label": "CONFIRMED",
      "probabilities": {
        "CONFIRMED": 0.81,
        "CANDIDATE": 0.15,
        "FALSE POSITIVE": 0.04
      }
    },
    {
      "row_index": 1,
      "label": "CANDIDATE",
      "probabilities": {
        "CONFIRMED": 0.35,
        "CANDIDATE": 0.55,
        "FALSE POSITIVE": 0.10
      }
    }
  ],
  "summary": {
    "total_rows": 2,
    "class_distribution": {
      "CONFIRMED": 1,
      "CANDIDATE": 1
    },
    "error_count": 0
  },
  "meta": {
    "model_version": "v1",
    "demo": false
  }
}
```

**Error Response** (400):
```json
{
  "detail": "File must be a CSV"
}
```

---

## Live Metrics

Get real-time inference metrics.

### `GET /api/metrics/live`

**Response**:
```json
{
  "count": 150,
  "class_histogram": {
    "CONFIRMED": 75,
    "CANDIDATE": 50,
    "FALSE POSITIVE": 25
  },
  "rolling_accuracy": 0.92,
  "latency_ms_avg": 25.5
}
```

**Fields**:
- `count` (integer): Total number of predictions made
- `class_histogram` (object): Count of predictions per class
- `rolling_accuracy` (float | null): Accuracy when true labels provided
- `latency_ms_avg` (float): Average prediction latency in milliseconds

---

## Log Metrics

Log inference metrics for a prediction.

### `POST /api/metrics/log`

**Request Body**:
```json
{
  "prediction": "CONFIRMED",
  "latency_ms": 23.5,
  "true_label": "CONFIRMED"
}
```

**Fields**:
- `prediction` (string): The predicted label
- `latency_ms` (float): Prediction latency
- `true_label` (string | null): Actual label if known (optional)

**Response**:
```json
{
  "status": "logged"
}
```

---

## OpenAPI Schema

Get the full OpenAPI specification.

### `GET /api/schema`

**Response**: OpenAPI 3.0 JSON schema

---

## Error Handling

All endpoints may return these error codes:

- **400 Bad Request**: Invalid input
- **422 Unprocessable Entity**: Validation error
- **500 Internal Server Error**: Server error

Error response format:
```json
{
  "error": "Error type",
  "detail": "Detailed error message",
  "demo": false
}
```

---

## Rate Limiting

Basic rate limiting is implemented:
- Limit: 100 requests per minute per IP
- Response when exceeded: 429 Too Many Requests

---

## Authentication

Currently, no authentication is required. For production:
- Add API key authentication
- Implement JWT tokens
- Use OAuth2 for user-based access

---

## Interactive Documentation

Once the backend is running, visit:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

These provide interactive API exploration and testing.

---

## Code Examples

### Python

```python
import requests

# Health check
response = requests.get('http://localhost:8000/api/health')
print(response.json())

# Single prediction
data = {
    "features": {
        "orbital_period": 10.5,
        "planet_radius": 1.2,
        "star_radius": 0.9,
        "star_mass": 0.95,
        "star_teff": 5600,
        "eq_temp": 800
    }
}
response = requests.post('http://localhost:8000/api/predict', json=data)
print(response.json())

# Batch prediction
with open('candidates.csv', 'rb') as f:
    files = {'file': f}
    response = requests.post('http://localhost:8000/api/predict-batch', files=files)
    print(response.json())
```

### JavaScript

```javascript
// Health check
fetch('http://localhost:8000/api/health')
  .then(res => res.json())
  .then(data => console.log(data));

// Single prediction
const features = {
  features: {
    orbital_period: 10.5,
    planet_radius: 1.2,
    star_radius: 0.9,
    star_mass: 0.95,
    star_teff: 5600,
    eq_temp: 800
  }
};

fetch('http://localhost:8000/api/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(features)
})
  .then(res => res.json())
  .then(data => console.log(data));

// Batch prediction
const formData = new FormData();
formData.append('file', csvFile);

fetch('http://localhost:8000/api/predict-batch', {
  method: 'POST',
  body: formData
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### cURL

```bash
# Health check
curl http://localhost:8000/api/health

# Single prediction
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "features": {
      "orbital_period": 10.5,
      "planet_radius": 1.2,
      "star_radius": 0.9,
      "star_mass": 0.95,
      "star_teff": 5600,
      "eq_temp": 800
    }
  }'

# Batch prediction
curl -X POST http://localhost:8000/api/predict-batch \
  -F "file=@candidates.csv"

# Live metrics
curl http://localhost:8000/api/metrics/live
```

---

## Versioning

Current API Version: **v1**

Future versions will use URL versioning:
- `/api/v1/predict`
- `/api/v2/predict`

---

**Last Updated**: 2025-10-03
