import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useJobContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-sm card p-8 mx-auto">
        <div className="flex flex-col space-y-2 text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Sign in to your account</h1>
          <p className="text-sm text-gray-500">Enter your email below to access your dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium leading-none text-zinc-900">Email</label>
            <input 
              id="email" 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@example.com" 
              className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
            />
          </div>
          <div className="space-y-2">
             <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium leading-none text-zinc-900">Password</label>
              <Link to="#" className="text-sm text-gray-500 hover:text-zinc-900 underline underline-offset-4">Forgot password?</Link>
             </div>
            <input 
              id="password" 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2"
            />
          </div>
          <button className="btn-primary w-full mt-6" type="submit">Sign In</button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500 gap-1.5 flex justify-center">
          Don't have an account? 
          <Link to="#" className="font-semibold text-zinc-900 hover:underline underline-offset-4">Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;