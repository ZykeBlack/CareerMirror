import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import BioData from './pages/BioData';
import Ambition from './pages/Ambition';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';

export type EvidenceLink = {
  id: string;
  url: string;
  label: string;
};

export type UserData = {
  name: string;
  qualifications: string;
  college: string;
  degree: string;
  age: string;
  location: string;
  technicalSkills: string[];
  softSkills: string[];
  targetRole: string;
  rejectionReason: string;
  evidenceLinks: EvidenceLink[];
  mappedSkills: Record<string, string>; // skill -> evidenceLink.id
};

const App: React.FC = () => {
  const [userData, setUserData] = useState<Partial<UserData>>({
    evidenceLinks: [],
    mappedSkills: {}
  });

  const updateUserData = (data: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...data }));
  };

  return (
    <Router>
      <div className="min-h-screen font-sans">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/biodata" element={<BioData updateUserData={updateUserData} />} />
          <Route path="/ambition" element={<Ambition updateUserData={updateUserData} userData={userData} />} />
          <Route path="/dashboard" element={<Dashboard userData={userData} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
