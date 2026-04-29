import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobContext } from '../../context/JobContext';
import Modal from '../ui/Modal';

const Navbar = () => {
  const { isAuthenticated, logout } = useJobContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
              <span className="w-8 h-8 rounded-md bg-zinc-900 flex items-center justify-center text-white">
                JP
              </span>
              <span className="hidden sm:inline-block">Job Portal</span>
            </Link>
            <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
              <Link to="/" className="hover:text-zinc-900 transition-colors">Home</Link>
              {isAuthenticated && (
                <Link to="/dashboard" className="hover:text-zinc-900 transition-colors">Dashboard</Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <button onClick={logout} className="text-sm font-medium text-gray-600 hover:text-zinc-900 transition-colors">
                Log out
              </button>
            ) : (
              <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-zinc-900 transition-colors">
                Log in
              </Link>
            )}
            <button onClick={() => setIsModalOpen(true)} className="btn-primary hidden sm:inline-flex">
              Post a Job
            </button>
          </div>
        </div>
      </nav>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Employer Portal"
      >
        <p>This feature is currently under construction for job seekers.</p>
      </Modal>
    </>
  );
};

export default Navbar;