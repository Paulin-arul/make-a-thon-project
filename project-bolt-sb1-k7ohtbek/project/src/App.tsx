import React, { useState, useEffect } from 'react';
import LoginPage from './components/auth/LoginPage';
import DashboardLayout from './components/layout/DashboardLayout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { StudentDataProvider } from './contexts/StudentDataContext';

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  return user ? <DashboardLayout /> : <LoginPage />;
}

function App() {
  return (
    <AuthProvider>
      <StudentDataProvider>
        <AppContent />
      </StudentDataProvider>
    </AuthProvider>
  );
}

export default App;