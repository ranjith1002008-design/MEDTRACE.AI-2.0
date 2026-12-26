# MedTrace AI

## Run
    cp .env.example .env      # add your own AI key here (optional)
    docker compose up --build
Open http://localhost:8080. API docs: http://localhost:8080/docs

Demo logins (password Demo@1234): demo@medtrace.test (patient), doctor@medtrace.test (doctor).

## Test
    pip install -r backend/requirements.txt pytest
    pytest

## Features
FastAPI + SQLite. Hashed passwords, expiring sessions, patient and doctor roles, per-doctor sharing,
report upload with OCR (user confirms the text), record verification, deletion, access log,
AI proxy that keeps your key on the server. Patient records are not sent to the AI;
the question you type and the first-aid notes are.

## Not included
Image/wound analysis, drug interaction checks, medication reminders, evidence graph, trend charts,
encryption at rest, HTTPS, PostgreSQL. Local demo only: use made-up data, not a medical device.
Set SEED_DEMO=0 before the first start to skip demo accounts.
