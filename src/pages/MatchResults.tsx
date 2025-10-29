import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { ArrowLeft, TrendingUp, CheckCircle, XCircle, Sparkles } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

interface MatchData {
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  ai_feedback: string;
}

export default function MatchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [matchData, setMatchData] = useState<MatchData | null>(null);
  const [jobTitle, setJobTitle] = useState('');
  const [resumeName, setResumeName] = useState('');

  const resumeId = searchParams.get('resume');
  const jobId = searchParams.get('job');

  useEffect(() => {
    if (resumeId && jobId) {
      calculateMatch();
    }
  }, [resumeId, jobId]);

  const calculateMatch = async () => {
    try {
      const [resumeRes, jobRes] = await Promise.all([
        supabase.from('resumes').select('*').eq('id', resumeId).single(),
        supabase.from('jobs').select('*').eq('id', jobId).single(),
      ]);

      const resume = resumeRes.data;
      const job = jobRes.data;

      setResumeName(resume.file_name);
      setJobTitle(job.title);

      const resumeSkillsSet = new Set(resume.skills.map((s: string) => s.toLowerCase()));
      const jobSkillsSet = new Set(job.required_skills.map((s: string) => s.toLowerCase()));

      const matched: string[] = [];
      const missing: string[] = [];

      job.required_skills.forEach((skill: string) => {
        if (resumeSkillsSet.has(skill.toLowerCase())) {
          matched.push(skill);
        } else {
          missing.push(skill);
        }
      });

      const matchScore = job.required_skills.length > 0
        ? Math.round((matched.length / job.required_skills.length) * 100)
        : 0;

      const feedback = generateFeedback(matchScore, matched, missing, job.title);

      setMatchData({
        match_score: matchScore,
        matched_skills: matched,
        missing_skills: missing,
        ai_feedback: feedback,
      });

      await supabase.from('matches').upsert({
        resume_id: resumeId,
        job_id: jobId,
        match_score: matchScore,
        matched_skills: matched,
        missing_skills: missing,
        ai_feedback: feedback,
      });

    } catch (error) {
      console.error('Error calculating match:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateFeedback = (score: number, matched: string[], missing: string[], title: string) => {
    if (score >= 80) {
      return `Excellent match! Your resume aligns very well with the ${title} position. Your skills in ${matched.slice(0, 3).join(', ')} make you a strong candidate.`;
    } else if (score >= 60) {
      return `Good match! You have ${matched.length} relevant skills for this ${title} role. Consider developing skills in ${missing.slice(0, 2).join(' and ')} to strengthen your application.`;
    } else {
      return `Your resume shows potential for the ${title} position with ${matched.length} matching skills. Focus on gaining experience in ${missing.slice(0, 3).join(', ')} to improve your chances.`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Analyzing match...</p>
        </div>
      </div>
    );
  }

  if (!matchData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Unable to calculate match</p>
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-orange-100';
  };

  const chartData = [
    { name: 'Matched', value: matchData.matched_skills.length, color: '#10b981' },
    { name: 'Missing', value: matchData.missing_skills.length, color: '#ef4444' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 font-medium"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Match Analysis</h1>
              <p className="text-slate-600">{resumeName} vs {jobTitle}</p>
            </div>
          </div>

          <div className={`${getScoreBgColor(matchData.match_score)} rounded-2xl p-8 mb-8 text-center`}>
            <div className="flex items-center justify-center gap-3 mb-2">
              <TrendingUp className={`h-8 w-8 ${getScoreColor(matchData.match_score)}`} />
              <h2 className={`text-6xl font-bold ${getScoreColor(matchData.match_score)}`}>
                {matchData.match_score}%
              </h2>
            </div>
            <p className="text-lg font-semibold text-slate-700">Match Score</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 mb-8 border border-blue-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              AI Feedback
            </h3>
            <p className="text-slate-700 leading-relaxed">{matchData.ai_feedback}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-green-50 rounded-xl p-6 border border-green-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Matched Skills ({matchData.matched_skills.length})
              </h3>
              <div className="space-y-2">
                {matchData.matched_skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    <span className="text-slate-700">{skill}</span>
                  </div>
                ))}
                {matchData.matched_skills.length === 0 && (
                  <p className="text-slate-500 text-sm">No matching skills found</p>
                )}
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border border-red-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                Missing Skills ({matchData.missing_skills.length})
              </h3>
              <div className="space-y-2">
                {matchData.missing_skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    <span className="text-slate-700">{skill}</span>
                  </div>
                ))}
                {matchData.missing_skills.length === 0 && (
                  <p className="text-slate-500 text-sm">Perfect match! No missing skills</p>
                )}
              </div>
            </div>
          </div>

          {(matchData.matched_skills.length > 0 || matchData.missing_skills.length > 0) && (
            <div className="bg-slate-50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 text-center">
                Skills Distribution
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
