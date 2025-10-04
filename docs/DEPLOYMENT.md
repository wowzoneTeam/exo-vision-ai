# Deployment Guide

This guide covers various deployment options for ExoVision AI.

## Table of Contents
1. [Docker Deployment](#docker-deployment)
2. [Local Development](#local-development)
3. [Production Deployment](#production-deployment)
4. [Environment Variables](#environment-variables)
5. [Model Integration](#model-integration)

## Docker Deployment

The easiest way to deploy the full stack is using Docker Compose.

### Prerequisites
- Docker 20.10+
- Docker Compose 2.0+

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd exovision-ai
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env if needed
   ```

3. **Start services**
   ```bash
   docker-compose up -d
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

5. **View logs**
   ```bash
   docker-compose logs -f
   ```

6. **Stop services**
   ```bash
   docker-compose down
   ```

## Local Development

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python3.11 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the server**
   ```bash
   python main.py
   ```

   Or with uvicorn:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Production Deployment

### Backend Production

1. **Use production-grade ASGI server**
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
   ```

2. **Or use Gunicorn with Uvicorn workers**
   ```bash
   pip install gunicorn
   gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
   ```

### Frontend Production

1. **Build optimized bundle**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

3. **Or use PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start npm --name "exovision-frontend" -- start
   ```

### Reverse Proxy (Nginx)

Example Nginx configuration:

```nginx
server {
    listen 80;
    server_name exovision.example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/ {
        proxy_pass http://localhost:8000/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Environment Variables

### Frontend (.env)

```bash
# NASA API Key (optional, defaults to DEMO_KEY)
NASA_API_KEY=your_nasa_api_key_here

# Backend URL
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
BACKEND_URL=http://localhost:8000

# Application
NEXT_PUBLIC_APP_NAME=ExoVision AI
```

### Backend

Backend reads environment variables for model paths:

```bash
MODEL_PATH=/models/best_model.joblib
SCALER_PATH=/models/scaler.joblib
```

## Model Integration

### Preparing Model Artifacts

1. **Train your model** using the Jupyter notebook

2. **Export artifacts**
   ```python
   from joblib import dump

   # Save trained model
   dump(best_model, 'models/best_model.joblib')

   # Save feature scaler
   dump(scaler, 'models/scaler.joblib')
   ```

3. **Place in models directory**
   ```bash
   cp best_model.joblib /path/to/exovision-ai/models/
   cp scaler.joblib /path/to/exovision-ai/models/
   ```

4. **Restart backend**
   ```bash
   # If using Docker
   docker-compose restart backend

   # If running locally
   # Stop and restart the backend server
   ```

### Demo Mode

If model artifacts are not present, the backend automatically runs in **DEMO mode**:
- Uses simulated predictions
- Returns deterministic results (seeded random)
- Displays a banner on the frontend

## Health Checks

Monitor application health:

```bash
# Backend health
curl http://localhost:8000/api/health

# Expected response:
{
  "status": "healthy",
  "model_loaded": true,
  "demo": false,
  "model_info": {...}
}
```

## Performance Optimization

### Backend
- Use multiple workers: `--workers 4`
- Enable caching for frequently accessed data
- Monitor memory usage with model loading

### Frontend
- Images are optimized via Next.js
- Code splitting is automatic
- Static pages are pre-rendered

## Troubleshooting

### Backend won't start
- Check Python version: `python --version` (requires 3.11+)
- Verify dependencies: `pip list`
- Check model paths in logs

### Frontend build fails
- Clear cache: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (requires 18+)

### Models not loading
- Verify file paths in `models/` directory
- Check file permissions
- Review backend logs for errors

### CORS errors
- Ensure backend CORS is configured
- Check `NEXT_PUBLIC_BACKEND_URL` matches backend address
- Verify network connectivity between services

## Monitoring

### Logs

**Docker:**
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

**Local:**
- Backend logs to stdout
- Frontend logs to console and `.next/` directory

### Metrics

Access live metrics at:
- API: `GET /api/metrics/live`
- Frontend: Home page metrics dashboard

## Security Considerations

1. **API Keys**: Never commit `.env` files
2. **HTTPS**: Use SSL certificates in production
3. **Firewall**: Restrict backend port (8000) access
4. **Updates**: Keep dependencies up to date
5. **Secrets**: Use environment variables for sensitive data

## Scaling

### Horizontal Scaling
- Deploy multiple backend instances behind a load balancer
- Use Docker Swarm or Kubernetes for orchestration

### Vertical Scaling
- Increase worker count based on CPU cores
- Allocate more memory for model loading

## Backup & Recovery

### Model Artifacts
```bash
# Backup
tar -czf models-backup.tar.gz models/

# Restore
tar -xzf models-backup.tar.gz
```

### Configuration
- Store `.env` files securely
- Document custom configurations
- Version control infrastructure as code

## Support

For deployment issues:
1. Check logs first
2. Review this guide
3. Open an issue on GitHub
4. Contact the team

---

**Last Updated**: 2025-10-03
