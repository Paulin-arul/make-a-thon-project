import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from '../dashboard/Dashboard';
import Profile from '../profile/Profile';
import LearningCenter from '../learning/LearningCenter';
import Assessments from '../assessments/Assessments';
import ProgressTracker from '../progress/ProgressTracker';
import EventsCirculars from '../events/EventsCirculars';
import HelpSupport from '../support/HelpSupport';

export type ActiveSection = 
  | 'dashboard' 
  | 'profile' 
  | 'learning' 
  | 'assessments' 
  | 'progress' 
  | 'events' 
  | 'help';

const DashboardLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveSection} />;
      case 'profile':
        return <Profile />;
      case 'learning':
        return <LearningCenter />;
      case 'assessments':
        return <Assessments />;
      case 'progress':
        return <ProgressTracker />;
      case 'events':
        return <EventsCirculars />;
      case 'help':
        return <HelpSupport />;
      default:
        return <Dashboard onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
        <Header
          activeSection={activeSection}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;