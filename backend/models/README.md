# Models Directory

Place your trained model artifacts here:

- `best_model.joblib` - Trained ML model (from Jupyter notebook)
- `scaler.joblib` - Feature scaler

## Training

Train your model using the provided Jupyter notebook and export the artifacts:

```python
from joblib import dump

dump(model, 'models/best_model.joblib')
dump(scaler, 'models/scaler.joblib')
```

## Demo Mode

If these files are not present, the backend will automatically run in **DEMO mode** with simulated predictions.
