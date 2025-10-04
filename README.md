# ExoVision AI

**Discover New Worlds with Machine Learning**

A production-grade NASA-inspired web application for automated exoplanet classification using machine learning. Built for the NASA Space Apps Challenge 2025 by Team Techzone.

![ExoVision AI](https://images.pexels.com/photos/355906/pexels-photo-355906.jpeg?w=1200)

## 🚀 Overview

ExoVision AI is an advanced machine learning platform that automates the identification of exoplanets using NASA's open-source datasets from Kepler, K2, and TESS missions. The platform leverages AI models—including convolutional neural networks and gradient boosting—to classify light curve data into:

- ✅ **Confirmed** exoplanets
- 🔍 **Candidate** exoplanets
- ❌ **False Positive** detections

## ✨ Features

### Core Functionality
- **Real-time Classification**: Instant predictions with probability distributions
- **Batch Processing**: Upload CSV files for bulk analysis
- **Model Explainability**: Feature importance visualization
- **Live Metrics**: Real-time system performance monitoring
- **Demo Mode**: Automatic fallback with simulated predictions

### User Experience
- **Bilingual Support**: Full English/Arabic localization with RTL support
- **NASA-Inspired Design**: Dark theme with space aesthetics
- **Responsive**: Optimized for mobile, tablet, and desktop
- **NASA Image Gallery**: Browse stunning space imagery
- **Accessibility**: WCAG compliant with semantic HTML

### Technical
- **FastAPI Backend**: High-performance Python API
- **Next.js Frontend**: Server-side rendering and optimized delivery
- **Docker Support**: Full containerization for easy deployment
- **CI/CD Pipeline**: Automated testing and builds
- **Type Safety**: Full TypeScript coverage

## 📋 Tech Stack

### Frontend
- Next.js 13 (App Router)
- TypeScript
- TailwindCSS
- Radix UI / shadcn/ui
- SWR for data fetching

### Backend
- FastAPI (Python 3.11)
- Scikit-learn
- Joblib
- Pydantic
- Uvicorn

### Infrastructure
- Docker & Docker Compose
- GitHub Actions
- Vitest (Frontend Testing)
- Pytest (Backend Testing)

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker (optional)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd exovision-ai
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your NASA_API_KEY (optional, defaults to DEMO_KEY)
   ```

3. **Start the backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   # Backend runs on http://localhost:8000
   ```

4. **Start the frontend** (in a new terminal)
   ```bash
   npm install
   npm run dev
   # Frontend runs on http://localhost:3000
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

The easiest way to run the entire stack:

```bash
docker-compose up --build
```

Access the application at [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

```
exovision-ai/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (proxies)
│   ├── classify/          # Classification page
│   ├── batch/             # Batch processing page
│   ├── gallery/           # NASA image gallery
│   └── about/             # About page
├── backend/               # FastAPI backend
│   ├── main.py           # FastAPI app
│   ├── models_io.py      # Model loading
│   ├── pipeline.py       # Prediction pipeline
│   ├── schemas.py        # Pydantic models
│   └── tests/            # Backend tests
├── components/            # React components
├── contexts/              # React contexts (i18n)
├── i18n/                  # Translation files
├── lib/                   # Utilities
├── models/                # ML model artifacts
│   ├── best_model.joblib # Trained model (place here)
│   └── scaler.joblib     # Feature scaler (place here)
├── docker-compose.yml     # Docker orchestration
└── README.md             # This file
```

## 🤖 Model Integration

### Training Your Model

1. Train your model using the provided Jupyter notebook
2. Export the artifacts:
   ```python
   from joblib import dump
   dump(model, 'models/best_model.joblib')
   dump(scaler, 'models/scaler.joblib')
   ```

3. Place the files in the `models/` directory
4. Restart the backend

### Demo Mode

If model artifacts are not present, the backend automatically runs in **DEMO mode** with simulated predictions. A banner will appear on the frontend indicating demo status.

## 🧪 Testing

### Frontend Tests
```bash
npm test
```

### Backend Tests
```bash
cd backend
pytest
```

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

## 🚢 Production Build

### Frontend
```bash
npm run build
npm start
```

### Backend
```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Docker Production
```bash
docker-compose up -d
```

## 🔌 API Documentation

Once the backend is running, access interactive API docs at:
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

### Key Endpoints

- `GET /api/health` - Health check and model status
- `POST /api/predict` - Single prediction
- `POST /api/predict-batch` - Batch predictions from CSV
- `GET /api/metrics/live` - Live metrics

## 🌍 Internationalization

ExoVision AI supports English and Arabic with full RTL (right-to-left) layout support. Toggle languages using the globe icon in the navigation bar.

Translation files are located in `i18n/en.json` and `i18n/ar.json`.

## 📊 Features Explained

### Classification Form
Enter stellar and planetary parameters:
- Orbital Period (days)
- Planet Radius (Earth radii)
- Star Radius (solar radii)
- Star Mass (solar masses)
- Star Temperature (K)
- Equilibrium Temperature (K)
- Optional: Transit depth, duration, impact parameter

### Batch Processing
Upload a CSV file with multiple rows of exoplanet data. The system will:
1. Process all rows
2. Display results in a table
3. Show summary statistics
4. Allow export of results

### Live Metrics
Monitor system performance:
- Total predictions made
- Class distribution
- Average prediction latency
- Rolling accuracy (when labels provided)

## 👥 Team Techzone

- **Marwan Abdelghaffar** - AI Dev | Data Analysis | Lead | Data Eng | Cloud
- **Nada Hossam** - Web Dev | UI/UX
- **Rahma Ahmed** - Storytelling | Video | Outreach

## 📝 Challenge

**NASA Space Apps Challenge 2025**
*A World Away: Hunting for Exoplanets with AI*

This project balances scientific accuracy with an engaging user interface to make exoplanet discovery accessible to both researchers and the general public.

## 🎨 Design Philosophy

- **NASA-Inspired**: Dark theme with NASA blue (#0B3D91) and NASA red (#FC3D21)
- **Clean & Modern**: Inter font with tight tracking
- **Accessible**: High contrast, semantic HTML, keyboard navigation
- **Performant**: Optimized images, code splitting, lazy loading

## ⚠️ Disclaimer

This website is not affiliated with NASA. NASA imagery is used under NASA media usage guidelines.

## 📄 License

This project is created for the NASA Space Apps Challenge 2025.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ by Team Techzone**
