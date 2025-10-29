import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Briefcase, MapPin, DollarSign, Calendar, ArrowLeft, Zap } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  description: string;
  required_skills: string[];
  location: string;
  salary_range: string;
  created_at: string;
}

interface Resume {
  id: string;
  file_name: string;
}

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [loading, setLoading] = useState(true);
  const [matching, setMatching] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const { data: jobData } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .single();

      setJob(jobData);

      if (profile?.role === 'candidate') {
        const { data: resumesData } = await supabase
          .from('resumes')
          .select('id, file_name')
          .eq('user_id', user?.id);
        setResumes(resumesData || []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async () => {
    if (!selectedResume) return;

    setMatching(true);
    try {
      navigate(`/match?resume=${selectedResume}&job=${id}`);
    } catch (error) {
      console.error('Error creating match:', error);
    } finally {
      setMatching(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Job not found</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-600 hover:text-blue-700"
          >
            Go back to dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-4">
              <div className="p-4 bg-blue-600 rounded-xl">
                <Briefcase className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                <p className="text-xl text-slate-700 font-semibold">{job.company}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {job.location && (
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="h-5 w-5" />
                <span>{job.location}</span>
              </div>
            )}
            {job.salary_range && (
              <div className="flex items-center gap-2 text-slate-600">
                <DollarSign className="h-5 w-5" />
                <span>{job.salary_range}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="h-5 w-5" />
              <span>Posted {new Date(job.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Job Description</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.required_skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {profile?.role === 'candidate' && resumes.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="h-6 w-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-slate-900">Match Your Resume</h2>
            </div>
            <p className="text-slate-600 mb-6">
              Select a resume to see how well it matches this job using AI analysis.
            </p>
            <div className="space-y-4">
              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a resume...</option>
                {resumes.map((resume) => (
                  <option key={resume.id} value={resume.id}>
                    {resume.file_name}
                  </option>
                ))}
              </select>
              <button
                onClick={handleMatch}
                disabled={!selectedResume || matching}
                className="w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {matching ? 'Analyzing...' : 'Analyze Match'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
