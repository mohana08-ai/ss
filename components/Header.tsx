import React from 'react';
import Button from './common/Button';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="bg-[#1e293b] border-b border-slate-700">
      <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-white">
            Smart Slot
            </h1>
            <p className="mt-1 text-slate-400">
            Automate timetable generation with an intelligent scheduling assistant.
            </p>
        </div>
        <Button onClick={onLogout} variant="secondary">
            Logout
        </Button>
      </div>
    </header>
  );
};

export default Header;
