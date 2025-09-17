import React, { useState } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import TimetableDisplay from './components/TimetableDisplay';
import { useTimetableGenerator } from './hooks/useTimetableGenerator';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const {
    state,
    addTeacher,
    removeTeacher,
    addSubject,
    removeSubject,
    addClassroom,
    removeClassroom,
    addGroup,
    removeGroup,
    setConstraints,
    handleGenerate,
  } = useTimetableGenerator();

  const handleLogin = (username: string, password: string): boolean => {
    // Mock authentication: In a real app, this would be an API call.
    if (username === 'admin' && password === 'password') {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Header onLogout={handleLogout} />
      <main className="container mx-auto p-4 lg:p-8 flex flex-col gap-8">
        <InputSection
          teachers={state.teachers}
          subjects={state.subjects}
          classrooms={state.classrooms}
          groups={state.groups}
          constraints={state.constraints}
          onAddTeacher={addTeacher}
          onRemoveTeacher={removeTeacher}
          onAddSubject={addSubject}
          onRemoveSubject={removeSubject}
          onAddClassroom={addClassroom}
          onRemoveClassroom={removeClassroom}
          onAddGroup={addGroup}
          onRemoveGroup={removeGroup}
          onSetConstraints={setConstraints}
          onGenerate={handleGenerate}
          isLoading={state.isLoading}
        />
        <TimetableDisplay
          timetable={state.timetable}
          isLoading={state.isLoading}
          error={state.error}
          groups={state.groups}
        />
      </main>
    </div>
  );
};

export default App;
