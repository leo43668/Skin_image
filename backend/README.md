
# DermoAI Backend (Django)

## Setup
```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver 0.0.0.0:8000
```

## API
- `GET /api/health/` -> status
- `POST /api/analyze/` -> fields: `image` (multipart) and optional `text`
