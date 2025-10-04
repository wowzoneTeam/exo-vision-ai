const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

export interface PredictionFeatures {
  orbital_period: number;
  planet_radius: number;
  star_radius: number;
  star_mass: number;
  star_teff: number;
  eq_temp: number;
  transit_depth?: number;
  transit_duration?: number;
  impact_param?: number;
}

export interface PredictionResponse {
  label: string;
  probabilities: Record<string, number>;
  explain: {
    feature_importance: Array<{
      feature: string;
      importance: number;
    }>;
  };
  meta: {
    model_version: string;
    demo: boolean;
  };
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  demo: boolean;
  model_info: any;
}

export interface LiveMetrics {
  count: number;
  class_histogram: Record<string, number>;
  rolling_accuracy: number | null;
  latency_ms_avg: number;
}

export async function getHealth(): Promise<HealthResponse> {
  const response = await fetch(`${BACKEND_URL}/api/health`);
  if (!response.ok) throw new Error('Health check failed');
  return response.json();
}

export async function predict(features: PredictionFeatures): Promise<PredictionResponse> {
  const response = await fetch(`${BACKEND_URL}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ features }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Prediction failed');
  }

  return response.json();
}

export async function predictBatch(file: File): Promise<any> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${BACKEND_URL}/api/predict-batch`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Batch prediction failed');
  }

  return response.json();
}

export async function getLiveMetrics(): Promise<LiveMetrics> {
  const response = await fetch(`${BACKEND_URL}/api/metrics/live`);
  if (!response.ok) throw new Error('Failed to fetch metrics');
  return response.json();
}
