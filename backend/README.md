# Backend API - AI Resume Matcher

FastAPI backend for the AI Resume Analysis and Job Matching platform.

## Features

- RESTful API with FastAPI
- JWT authentication via Supabase
- Resume text extraction (PDF, DOCX)
- AI-powered skill matching using OpenAI
- Semantic similarity with embeddings
- Comprehensive match analysis

## Installation

1. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Environment setup**

Create `.env` file:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key
```

## Running the Server

**Development**
```bash
uvicorn main:app --reload
```

**Production**
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Project Structure

```
backend/
├── main.py                 # FastAPI application
├── core/
│   ├── config.py          # Configuration settings
│   ├── database.py        # Supabase client
│   ├── auth.py            # Authentication middleware
│   └── embeddings.py      # AI embedding functions
├── api/
│   └── routes/            # API endpoints
│       ├── auth.py        # Authentication routes
│       ├── jobs.py        # Job CRUD routes
│       ├── resumes.py     # Resume upload routes
│       └── match.py       # Matching routes
├── services/
│   ├── resume_service.py    # Resume processing
│   └── matching_service.py  # Match calculation
├── schemas/               # Pydantic models
└── uploads/              # File storage
```

## Key Technologies

- **FastAPI** - Modern, fast API framework
- **Supabase** - Backend as a Service
- **OpenAI** - Text embeddings and AI analysis
- **PyPDF2** - PDF text extraction
- **python-docx** - DOCX text extraction
- **Pydantic** - Data validation

## Development Notes

- All routes require authentication except `/` and `/health`
- Files are stored in `uploads/resumes/`
- Match scores range from 0-100
- Embeddings use OpenAI's text-embedding-3-small model
- CORS enabled for frontend integration
