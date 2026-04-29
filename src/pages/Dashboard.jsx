import { Link } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';

const Dashboard = () => {
  const { savedJobs, unsaveJob, isAuthenticated } = useJobContext();

  if (!isAuthenticated) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 mb-4">Access Denied</h2>
        <p className="text-gray-500 mb-6">Please log in to view your dashboard.</p>
        <Link to="/login" className="btn-primary">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">My Dashboard</h1>
      </div>
      
      <div>
        <h2 className="text-xl font-bold text-zinc-900 mb-4">Saved Jobs ({savedJobs.length})</h2>
        
        {savedJobs.length === 0 ? (
          <div className="card p-12 text-center text-gray-500 mt-4 border-dashed border-gray-200">
            <p className="mb-4 text-lg">You haven't saved any jobs yet.</p>
            <Link to="/" className="btn-secondary">Browse Jobs</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {savedJobs.map(job => (
              <div key={job.id} className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border-gray-200 hover:border-zinc-300 transition-all">
                <div className="space-y-3 flex-1">
                  <div>
                    <h3 className="font-semibold text-xl text-zinc-900">{job.title}</h3>
                    <p className="text-sm font-medium text-gray-500 mt-1">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-medium text-gray-600">
                    <span className="inline-flex items-center rounded-md bg-gray-100 px-2.5 py-1">{job.location}</span>
                    <span className="inline-flex items-center rounded-md bg-gray-100 px-2.5 py-1">{job.salary}</span>
                    <span className="inline-flex items-center rounded-md bg-gray-100 px-2.5 py-1">{job.type}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to={`/job/${job.id}`} className="btn-primary justify-center">
                    View Details
                  </Link>
                  <button 
                    onClick={() => unsaveJob(job.id)} 
                    className="btn-secondary justify-center text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;