FROM python:3.12-slim
RUN apt-get update && apt-get install -y --no-install-recommends tesseract-ocr tesseract-ocr-eng tesseract-ocr-tam tesseract-ocr-mal tesseract-ocr-tel tesseract-ocr-kan tesseract-ocr-hin && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY backend backend
COPY frontend frontend
ENV DATA_DIR=/data
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
