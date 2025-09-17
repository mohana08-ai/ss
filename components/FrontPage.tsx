import React from 'react';
import Button from './common/Button';

interface FrontPageProps {
  onGetStarted: () => void;
}

const FrontPage: React.FC<FrontPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <div className="absolute w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob top-1/4 left-1/4"></div>
        <div className="absolute w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000 top-1/2 right-1/4"></div>
        <div className="absolute w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000 bottom-1/4 left-1/2"></div>
      </div>
      
      <div className="z-10 animate-fade-in-up">
        <h1 className="text-6xl md:text-8xl font-extrabold text-white tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-500">
            Smart Slot
          </span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
          Intelligent Timetable Generation, Simplified.
        </p>
        <div className="mt-10">
          <Button onClick={onGetStarted} className="px-8 py-3 text-lg">
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FrontPage;
