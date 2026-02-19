
import React, { useEffect, useState } from 'react';
import { Navigate, Route, HashRouter as Router, Routes } from 'react-router-dom';
import { DashboardLayout } from './components/Layout';
import { ManualTestCreator } from './pages/AITestGenerator';
import { Analytics } from './pages/Analytics';
import { Dashboard } from './pages/Dashboard';
import { Landing } from './pages/Landing';
import { LiveClass } from './pages/LiveClass';
import { Login } from './pages/Login';
import { ManageFaculty } from './pages/ManageFaculty';
import { ManageStudents } from './pages/ManageStudents';
import { ManageSubjects } from './pages/ManageSubjects';
import { Materials } from './pages/Materials';
import { StudentTests } from './pages/StudentTests';
import { SupabaseDebugger } from './pages/SupabaseDebugger';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('SKDAV_USER');
  };

  useEffect(() => {
    const saved = localStorage.getItem('SKDAV_USER');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('SKDAV_USER', JSON.stringify(u));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        
        <Route 
          path="/dashboard" 
          element={
            user ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <Dashboard user={user} />
              </DashboardLayout>
            ) : <Navigate to="/" />
          } 
        />

        <Route 
          path="/live-class" 
          element={
            user ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <LiveClass user={user} />
              </DashboardLayout>
            ) : <Navigate to="/" />
          } 
        />

        <Route 
          path="/manage-students" 
          element={
            user?.role === 'Faculty' ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <ManageStudents />
              </DashboardLayout>
            ) : <Navigate to="/dashboard" />
          } 
        />

        <Route 
          path="/manage-faculty" 
          element={
            user?.role === 'Faculty' ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <ManageFaculty />
              </DashboardLayout>
            ) : <Navigate to="/dashboard" />
          } 
        />

        <Route 
          path="/manage-subjects" 
          element={
            user?.role === 'Faculty' ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <ManageSubjects />
              </DashboardLayout>
            ) : <Navigate to="/dashboard" />
          } 
        />

        <Route 
          path="/materials" 
          element={
            user ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <Materials user={user} />
              </DashboardLayout>
            ) : <Navigate to="/" />
          } 
        />

        <Route 
          path="/ai-test" 
          element={
            user?.role === 'Faculty' ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <ManualTestCreator />
              </DashboardLayout>
            ) : <Navigate to="/dashboard" />
          } 
        />

        <Route 
          path="/student-tests" 
          element={
            user?.role === 'Student' ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <StudentTests user={user} />
              </DashboardLayout>
            ) : <Navigate to="/dashboard" />
          } 
        />

        <Route 
          path="/analytics" 
          element={
            user ? (
              <DashboardLayout user={user} logout={handleLogout}>
                <Analytics user={user} />
              </DashboardLayout>
            ) : <Navigate to="/" />
          } 
        />

        {/* Supabase Debugger - Accessible without login for troubleshooting */}
        <Route 
          path="/debug-storage" 
          element={<SupabaseDebugger />} 
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
