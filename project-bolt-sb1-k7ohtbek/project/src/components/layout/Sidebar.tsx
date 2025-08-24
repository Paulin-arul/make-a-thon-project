import React from 'react';
import { 
  Home, 
  User, 
  BookOpen, 
  FileText, 
  BarChart3, 
  Calendar, 
  HelpCircle, 
  LogOut,
  Menu,
  Award
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ActiveSection } from './DashboardLayout';

interface SidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeSection, 
  onSectionChange, 
  collapsed,
  onToggleCollapse 
}) => {
  const { logout, user } = useAuth();

  const menuItems = [
    { key: 'dashboard' as ActiveSection, icon: Home, label: 'Dashboard' },
    { key: 'profile' as ActiveSection, icon: User, label: 'Profile' },
    { key: 'learning' as ActiveSection, icon: BookOpen, label: 'Learning Center' },
    { key: 'assessments' as ActiveSection, icon: FileText, label: 'Assessments' },
    { key: 'progress' as ActiveSection, icon: BarChart3, label: 'Progress Tracker' },
    { key: 'events' as ActiveSection, icon: Calendar, label: 'Events & Circulars' },
    { key: 'help' as ActiveSection, icon: HelpCircle, label: 'Help & Support' },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={`fixed left-0 top-0 h-full bg-slate-800/95 backdrop-blur-xl border-r border-slate-700/50 transition-all duration-300 z-30 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg">Portal</h2>
                <p className="text-slate-400 text-xs">Student Dashboard</p>
              </div>
            </div>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-2 rounded-lg hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* User Info */}
      {!collapsed && user && (
        <div className="p-4 border-b border-slate-700/50">
          <div className="flex items-center space-x-3">
            <img
              src={user.profilePicture || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200'}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">{user.name}</p>
              <p className="text-slate-400 text-sm truncate">{user.rollNo}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.key;
            
            return (
              <li key={item.key}>
                <button
                  onClick={() => onSectionChange(item.key)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-[1.02]'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'group-hover:text-white'}`} />
                  {!collapsed && (
                    <span className="font-medium truncate">{item.label}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-700/50 transition-all duration-200 group"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && (
            <span className="font-medium">Logout</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;