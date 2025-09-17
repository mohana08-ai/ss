import React, { useState } from 'react';
import Button from './common/Button';
import Card from './common/Card';

interface LoginPageProps {
  onLogin: (username: string, password: string) => boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLoginAttempt = () => {
    const success = onLogin(username, password);
    if (!success) {
      setError('Invalid username or password.');
    } else {
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <div className="absolute w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob top-1/4 left-1/4"></div>
        <div className="absolute w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000 top-1/2 right-1/4"></div>
        <div className="absolute w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000 bottom-1/4 left-1/2"></div>
      </div>

      <div className="z-10 w-full max-w-md animate-fade-in-up">
         <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-500">
                    Smart Slot
                </span>
            </h1>
            <p className="mt-2 text-lg text-slate-400">
                Admin Login
            </p>
        </div>
        <Card>
            <div className="p-8">
                <div className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin"
                            className="w-full p-2 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-slate-700 text-white placeholder-slate-400"
                        />
                    </div>
                     <div>
                        <label htmlFor="password"  className="block text-sm font-medium text-slate-300 mb-2">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full p-2 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-slate-700 text-white placeholder-slate-400"
                             onKeyDown={(e) => e.key === 'Enter' && handleLoginAttempt()}
                        />
                    </div>
                    {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                    <Button onClick={handleLoginAttempt} fullWidth>
                        Log In
                    </Button>
                </div>
                <p className="text-xs text-slate-500 text-center pt-4 mt-4 border-t border-slate-700">
                    <strong>Hint:</strong> Use <code className="bg-slate-700 px-1 py-0.5 rounded">admin</code> and <code className="bg-slate-700 px-1 py-0.5 rounded">password</code> to log in.
                </p>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
