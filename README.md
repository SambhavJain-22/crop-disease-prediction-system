# Potato Disease Detection API

A FastAPI + TensorFlow project for potato leaf disease classification.

The API loads a trained Keras model from `model/1/1.keras` and predicts one of:
- `Early Blight`
- `Late Blight`
- `Healthy`

---

## Project Structure

```text
Disease/
  api/
    main.py
    requirement.txt
  model/
    1/
      1.keras
  PlantVillage/
  training/
```

- `api/main.py`: API server and inference logic.
- `model/1/1.keras`: Trained model used for predictions.
- `training/`: Training notebooks/scripts/data-prep assets.
- `PlantVillage/`: Dataset folder.

---

## Tech Stack

- Python
- FastAPI
- Uvicorn
- TensorFlow / Keras
- Pillow
- NumPy

---

## Setup

### 1) Create and activate virtual environment

Windows (PowerShell):

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 2) Install dependencies

```powershell
pip install -r api/requirement.txt
```

---

## Run the API

From the `Disease/` folder:

```powershell
python api/main.py
```

The API starts at:
- `http://localhost:8000`

Interactive docs:
- `http://localhost:8000/docs`
- `http://localhost:8000/redoc`

---

## API Endpoints

### `GET /ping`

Basic health ping.

Example response:

```json
{
  "jaiiii": "Hoooooo!"
}
```

### `POST /predict`

Accepts an image file and returns prediction output.

Request type:
- `multipart/form-data`
- Field name: `file`

Example response (current code):

```json
{
  "type": "<class 'numpy.ndarray'>",
  "shape": [256, 256, 3],
  "dtype": "uint8",
  "image_batch_shape": [1, 256, 256, 3],
  "prediction_batch": [[0.1, 0.8, 0.1]],
  "class_scores": {
    "Early Blight": 0.1,
    "Late Blight": 0.8,
    "Healthy": 0.1
  },
  "predicted_class": "Late Blight",
  "confidence": 0.8
}
```

---

## Test with cURL

From `Disease/`:

```bash
curl -X POST "http://localhost:8000/predict" -F "file=@sample_leaf.jpg"
```

---

## Common Issues

- **Model file not found**
  - Ensure `model/1/1.keras` exists.
  - Keep the same folder layout expected in `api/main.py`.

- **`ModuleNotFoundError`**
  - Confirm your virtual environment is activated.
  - Reinstall dependencies from `api/requirement.txt`.

- **Image upload errors**
  - Use valid image files (`.jpg`, `.jpeg`, `.png`).


---

## Production-Readiness Roadmap

Recommended implementation order:

1. **API hardening**
   - Add `/health` endpoint with model status.
   - Return consistent error responses.
   - Validate file type and max upload size.
   - Remove debug prints from response and logs.

2. **Configuration management**
   - Move settings (model path, host, port, CORS) to environment variables.
   - Add a dedicated config module.

3. **Security**
   - Add API key auth for `/predict`.
   - Add rate limiting (per IP/API key).
   - Add CORS allowlist for frontend domains.

4. **Observability**
   - Add structured logging with request id and latency.
   - Add metrics endpoint (Prometheus format).
   - Track model version in logs and responses.

5. **Testing**
   - Add unit tests for `/ping` and `/predict`.
   - Add invalid-input tests (empty file, bad format).
   - Add regression tests against sample labeled images.

6. **Deployment**
   - Add `requirements.txt` standardization.
   - Add Dockerfile and `.dockerignore`.
   - Run with gunicorn + uvicorn worker in Linux production.
   - Add CI workflow (lint + tests + image build).

7. **Feature growth**
   - Prediction history (DB).
   - User accounts (optional).
   - Top-k predictions and confidence threshold fallback to `uncertain`.
   - Disease-specific treatment tips in response payload.

---
