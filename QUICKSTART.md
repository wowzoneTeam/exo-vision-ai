# ExoVision AI - Quick Start Guide

Get up and running in 5 minutes!

## 🚀 Fastest Start (Docker)

```bash
# 1. Clone the repository
git clone <repository-url>
cd exovision-ai

# 2. Start everything
docker-compose up

# 3. Open your browser
open http://localhost:3000
```

That's it! The application is running in demo mode.

---

## 💻 Local Development

### Prerequisites
- Node.js 18+
- Python 3.11+

### Backend

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run server
python main.py
```

Backend runs at: http://localhost:8000

### Frontend

```bash
# 1. Install dependencies (from project root)
npm install

# 2. Run dev server
npm run dev
```

Frontend runs at: http://localhost:3000

---

## 📊 Adding Your Model

To use your trained model instead of demo mode:

```bash
# 1. Train your model (in Jupyter notebook)
# 2. Export artifacts
python
>>> from joblib import dump
>>> dump(model, 'models/best_model.joblib')
>>> dump(scaler, 'models/scaler.joblib')

# 3. Restart backend
docker-compose restart backend
# or restart your local Python server
```

---

## 🎯 First Classification

1. Navigate to **Classify** page
2. Enter sample values:
   - Orbital Period: `10.5`
   - Planet Radius: `1.2`
   - Star Radius: `0.9`
   - Star Mass: `0.95`
   - Star Temp: `5600`
   - Eq Temp: `800`
3. Click **Classify**
4. View results!

---

## 📁 Batch Processing

1. Create a CSV file:
```csv
orbital_period,planet_radius,star_radius,star_mass,star_teff,eq_temp
10.5,1.2,0.9,0.95,5600,800
15.2,2.1,1.1,1.05,5800,1000
```

2. Go to **Batch** page
3. Upload your CSV
4. Download results

---

## 🌍 Language Toggle

Click the globe icon (🌐) in the navigation to switch between:
- English
- العربية (Arabic with RTL)

---

## 🔍 Checking Status

Visit http://localhost:8000/api/health

```json
{
  "status": "healthy",
  "model_loaded": true,
  "demo": false
}
```

- `demo: true` = Using simulated predictions
- `demo: false` = Using your trained model

---

## 📚 Next Steps

- Read [README.md](./README.md) for complete overview
- Check [docs/USAGE.md](./docs/USAGE.md) for detailed usage
- See [docs/API.md](./docs/API.md) for API reference
- Review [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for production

---

## ⚡ Common Issues

**Build fails?**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Backend won't start?**
```bash
pip install -r backend/requirements.txt --upgrade
```

**Port already in use?**
```bash
# Change ports in docker-compose.yml or .env
```

---

## 🆘 Getting Help

1. Check the documentation in `docs/`
2. Review the FAQ in README.md
3. Open an issue on GitHub
4. Contact Team Techzone

---

**Happy Exoplanet Hunting!** 🪐✨

---

Made with ❤️ by Team Techzone | NASA Space Apps Challenge 2025
