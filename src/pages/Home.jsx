import { useState, useEffect, useRef } from 'react';
import { useJobContext } from '../context/JobContext';
import { Link } from 'react-router-dom';
import Modal from '../components/ui/Modal';

const Home = () => {
  const { jobs, loading } = useJobContext();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const featuredRolesRef = useRef(null);
  
  const jobsPerPage = 5;

  useEffect(() => {
    let result = jobs;
    
    if (searchTerm) {
      result = result.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        job.company.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterType) {
      result = result.filter(job => job.type === filterType);
    }
    
    setFilteredJobs(result);
    setCurrentPage(1); // Reset to page 1 on search/filter
  }, [jobs, searchTerm, filterType]);

  // Calculate the total number of pages
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  // Get the jobs for the current page
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const scrollToFeatured = () => {
    featuredRolesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-10">
      <section className="text-center py-16 px-4 md:py-24">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 mb-6">
          Find Your Next Great Opportunity
        </h1>
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          Discover premium roles at top startups and enterprise companies. Clean, simple, and straightforward.
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={scrollToFeatured} className="btn-primary text-base px-8 h-12">Browse Jobs</button>
          <button onClick={() => setIsModalOpen(true)} className="btn-secondary text-base px-8 h-12">Post a Job</button>
        </div>
      </section>

      <section ref={featuredRolesRef}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Featured Roles</h2>
            <span className="text-sm font-medium text-gray-500">{filteredJobs.length} jobs available</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="text" 
              placeholder="Search roles or companies..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-10 w-full sm:w-64 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
            />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex h-10 w-full sm:w-40 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Remote">Remote</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>
        
        {loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="card p-6 h-36 animate-pulse bg-gray-50 border-gray-200"></div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {currentJobs.map(job => (
                <div key={job.id} className="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-zinc-300 transition-all border-gray-200">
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
                  <div>
                    <Link to={`/job/${job.id}`} className="btn-primary w-full md:w-auto inline-flex">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {currentJobs.length === 0 && (
              <div className="text-center py-12 border border-dashed border-gray-200 rounded-xl">
                <p className="text-gray-500 font-medium text-lg">No roles found matching your criteria.</p>
                <button onClick={() => { setSearchTerm(''); setFilterType(''); }} className="mt-4 btn-secondary">
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-4">
                <button 
                  onClick={handlePrevious} 
                  disabled={currentPage === 1}
                  className="btn-secondary"
                >
                  Previous
                </button>
                <span className="text-sm font-medium text-gray-500">
                  Page {currentPage} of {totalPages}
                </span>
                <button 
                  onClick={handleNext} 
                  disabled={currentPage === totalPages}
                  className="btn-secondary"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Employer Portal"
      >
        <p>This feature is currently under construction for job seekers.</p>
      </Modal>
    </div>
  );
};

export default Home;