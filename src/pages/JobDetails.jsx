import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';

const JobDetails = () => {
  const { id } = useParams();
  const { jobs, loading, saveJob, savedJobs } = useJobContext();
  const [job, setJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && jobs.length > 0) {
      const foundJob = jobs.find(j => j.id.toString() === id);
      setJob(foundJob);
    }
  }, [id, jobs, loading]);

  const handleApply = () => {
    setApplied(true);
    // Simple mock toast notification
    setTimeout(() => setApplied(false), 3000);
  };

  const handleSave = () => {
    if (job) {
      saveJob(job);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading job details...</div>;
  }

  if (!job) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-zinc-900">Job not found</h2>
        <button onClick={() => navigate('/')} className="btn-secondary mt-4">Back to Home</button>
      </div>
    );
  }

  const isSaved = savedJobs.some(j => j.id === job.id);

  return (
    <div className="max-w-3xl mx-auto py-8">
      {applied && (
        <div className="fixed top-20 right-4 bg-zinc-900 text-white px-6 py-3 rounded-md shadow-lg z-50">
          Successfully applied for {job.title}!
        </div>
      )}
      
      <button onClick={() => navigate('/')} className="text-sm font-medium text-gray-500 hover:text-zinc-900 mb-6 flex items-center gap-2">
        &larr; Back to jobs
      </button>

      <div className="card p-8">
        <div className="border-b border-gray-200 pb-6 mb-6">
          <h1 className="text-3xl font-bold text-zinc-900 mb-2">{job.title}</h1>
          <p className="text-lg text-gray-600 mb-4">{job.company}</p>
          
          <div className="flex flex-wrap gap-3 text-sm font-medium text-gray-600">
            <span className="inline-flex items-center rounded-md bg-gray-100 px-3 py-1">{job.location}</span>
            <span className="inline-flex items-center rounded-md bg-gray-100 px-3 py-1">{job.salary}</span>
            <span className="inline-flex items-center rounded-md bg-gray-100 px-3 py-1">{job.type}</span>
          </div>
        </div>

        <div className="prose max-w-none mb-10 text-gray-700">
          <h3 className="text-xl font-semibold text-zinc-900 mb-3">Job Description</h3>
          <p className="leading-relaxed">{job.description}</p>
        </div>

        <div className="flex gap-4">
          <button onClick={handleApply} className="btn-primary px-8">
            Apply Now
          </button>
          <button 
            onClick={handleSave} 
            disabled={isSaved}
            className="btn-secondary px-6"
          >
            {isSaved ? 'Saved' : 'Save Job'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;