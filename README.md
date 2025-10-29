# AI Resume Analysis & Job Matching Platform

A full-stack web application that leverages AI to match resumes with job opportunities, providing intelligent analysis, skill extraction, and personalized recommendations.

## Features

### For Candidates
- **Resume Upload**: Upload resumes in PDF or DOCX format
- **Skill Extraction**: Automatic extraction of technical skills from resumes
- **Job Matching**: AI-powered matching with job postings
- **Match Analysis**: Detailed match reports with score, matched/missing skills, and AI feedback
- **Visual Analytics**: Interactive charts showing skill distribution

### For Recruiters
- **Job Posting**: Create and manage job listings with detailed requirements
- **Candidate Matching**: View how well candidates match your job requirements
- **Resume Access**: Browse uploaded resumes from qualified candidates
- **Match Insights**: AI-powered insights on candidate-job fit

### Technical Features
- **Secure Authentication**: JWT-based authentication via Supabase
- **Real-time Database**: Supabase PostgreSQL with Row Level Security
- **AI Analysis**: Skill matching and feedback generation
- **Responsive Design**: Modern, mobile-friendly UI with Tailwind CSS
- **Type-Safe**: Full TypeScript support for better code quality

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Supabase Client** for authentication and database

### Backend (Optional - for full AI features)
- **Python 3.10+**
- **FastAPI** for REST API
- **Supabase** for database and auth
- **OpenAI API** for embeddings and AI analysis
- **PyPDF2** for PDF text extraction
- **python-docx** for DOCX processing

### Database
- **Supabase PostgreSQL**
- Tables: profiles, resumes, jobs, matches
- Row Level Security enabled for data protection

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- (Optional) Python 3.10+ for backend features

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd project
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Environment Setup**

The project is pre-configured with Supabase. The environment variables are already set in `.env`:
```env
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

4. **Database Setup**

The database schema has been automatically created with the following tables:
- `profiles` - User profiles with role (candidate/recruiter)
- `resumes` - Uploaded resume data and extracted skills
- `jobs` - Job postings with requirements
- `matches` - Match results between resumes and jobs

### Running the Application

**Development Mode**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

**Production Build**
```bash
npm run build
npm run preview
```

### Optional: Backend Setup

For full AI features with OpenAI integration:

1. **Install Python dependencies**
```bash
cd backend
pip install -r requirements.txt
```

2. **Configure backend environment**

Create `backend/.env`:
```env
SUPABASE_URL=<your-supabase-url>
SUPABASE_KEY=<your-supabase-anon-key>
OPENAI_API_KEY=<your-openai-api-key>
```

3. **Run the backend**
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

## Project Structure

```
project/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx       # Authentication context
│   ├── lib/
│   │   └── supabase.ts           # Supabase client setup
│   ├── pages/
│   │   ├── Home.tsx              # Landing page
│   │   ├── Login.tsx             # Login page
│   │   ├── Register.tsx          # Registration page
│   │   ├── Dashboard.tsx         # Main dashboard
│   │   ├── UploadResume.tsx      # Resume upload
│   │   ├── PostJob.tsx           # Job posting
│   │   ├── JobDetails.tsx        # Job details view
│   │   └── MatchResults.tsx      # Match analysis
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # App entry point
│
├── backend/                      # Optional backend API
│   ├── api/
│   │   └── routes/              # API endpoints
│   ├── core/                    # Core functionality
│   ├── services/                # Business logic
│   ├── schemas/                 # Data validation
│   └── main.py                  # FastAPI app
│
└── supabase/
    └── migrations/              # Database migrations
```

## Usage Guide

### For Candidates

1. **Sign Up** as a candidate
2. **Upload Resume** - Go to Dashboard → Upload Resume
3. **Browse Jobs** - View available job postings
4. **Match Analysis** - Click on a job → Select your resume → Analyze Match
5. **View Results** - See your match score, matched skills, and recommendations

### For Recruiters

1. **Sign Up** as a recruiter
2. **Post Job** - Go to Dashboard → Post Job
3. **Add Details** - Include title, description, required skills, and more
4. **View Applicants** - See resumes from candidates
5. **Analyze Matches** - Check how well candidates match your requirements

## API Endpoints (Backend)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Resumes
- `POST /api/resumes/upload` - Upload resume
- `GET /api/resumes/` - Get user's resumes
- `GET /api/resumes/{id}` - Get specific resume
- `DELETE /api/resumes/{id}` - Delete resume

### Jobs
- `POST /api/jobs/` - Create job posting
- `GET /api/jobs/` - Get all active jobs
- `GET /api/jobs/{id}` - Get specific job
- `PUT /api/jobs/{id}` - Update job
- `DELETE /api/jobs/{id}` - Delete job

### Matching
- `POST /api/match/` - Create match analysis
- `GET /api/match/resume/{id}` - Get matches for resume
- `GET /api/match/job/{id}` - Get matches for job

## Database Schema

### profiles
- `id` - User ID (references auth.users)
- `full_name` - User's full name
- `email` - User's email
- `role` - 'candidate' or 'recruiter'

### resumes
- `id` - Resume ID
- `user_id` - User who uploaded
- `file_name` - Original filename
- `file_path` - Storage path
- `extracted_text` - Extracted resume text
- `skills` - Array of detected skills
- `embedding` - AI-generated embedding

### jobs
- `id` - Job ID
- `recruiter_id` - Recruiter who posted
- `title` - Job title
- `company` - Company name
- `description` - Job description
- `required_skills` - Array of required skills
- `location` - Job location
- `salary_range` - Salary information
- `is_active` - Active status

### matches
- `id` - Match ID
- `resume_id` - Resume reference
- `job_id` - Job reference
- `match_score` - Score 0-100
- `matched_skills` - Skills that match
- `missing_skills` - Skills needed
- `ai_feedback` - AI-generated feedback

## Security

- **Row Level Security (RLS)** enabled on all tables
- **JWT Authentication** via Supabase Auth
- **Secure API endpoints** with authentication middleware
- **Data isolation** - Users can only access their own data
- **Role-based access** - Different permissions for candidates and recruiters

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

## Acknowledgments

- Built with React, TypeScript, and Tailwind CSS
- Powered by Supabase for backend services
- AI features enabled by OpenAI
- Icons by Lucide React
- Charts by Recharts
