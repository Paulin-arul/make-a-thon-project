import React from 'react';
import { 
  BookOpen, 
  FileText, 
  Trophy, 
  Clock, 
  TrendingUp,
  Calendar,
  Bell,
  Play
} from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';
import { ActiveSection } from '../layout/DashboardLayout';

interface DashboardProps {
  onNavigate: (section: ActiveSection) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { subjects, assessments, badges, events } = useStudentData();

  const completedAssessments = assessments.filter(a => a.status === 'completed');
  const earnedBadges = badges.filter(b => b.earned);
  const upcomingEvents = events.slice(0, 3);

  const stats = [
    {
      title: 'Subjects Enrolled',
      value: subjects.length,
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      trend: '+2 this semester'
    },
    {
      title: 'Assessments Completed',
      value: completedAssessments.length,
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
      trend: `${assessments.length - completedAssessments.length} pending`
    },
    {
      title: 'Badges Earned',
      value: earnedBadges.length,
      icon: Trophy,
      color: 'from-green-500 to-teal-500',
      trend: `${badges.length - earnedBadges.length} remaining`
    },
    {
      title: 'Average Progress',
      value: Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length) + '%',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
      trend: '+12% this month'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
        <p className="text-blue-200 mb-4">Ready to continue your learning journey?</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('learning')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2 transform hover:scale-105"
          >
            <Play className="w-4 h-4" />
            <span>Continue Learning</span>
          </button>
          <button
            onClick={() => onNavigate('assessments')}
            className="bg-slate-700/50 border border-slate-600/50 hover:bg-slate-600/50 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
          >
            View Assessments
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-slate-400 text-sm mb-2">{stat.title}</p>
              <p className="text-xs text-slate-500">{stat.trend}</p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Recent Activity</span>
          </h3>
          <div className="space-y-4">
            {subjects.slice(0, 3).map((subject) => (
              <div key={subject.id} className="flex items-center space-x-4 p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                <div className={`w-12 h-12 bg-gradient-to-r ${subject.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {subject.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-white">{subject.name}</h4>
                  <p className="text-slate-400 text-sm">{subject.code}</p>
                  <div className="mt-2">
                    <div className="bg-slate-600 rounded-full h-2">
                      <div
                        className={`h-2 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-300`}
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{subject.progress}% complete</p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('learning')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Continue
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications & Upcoming */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">New assignment available</p>
                  <p className="text-slate-400 text-xs">Data Structures - Due Feb 15</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium">Assessment graded</p>
                  <p className="text-slate-400 text-xs">Capability Test - Score: 88%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Upcoming</span>
            </h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{event.title}</p>
                    <p className="text-slate-400 text-xs">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;