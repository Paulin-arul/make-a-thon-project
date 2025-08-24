import React from 'react';
import { 
  TrendingUp, 
  Award, 
  Calendar, 
  Target,
  BookOpen,
  FileText,
  Clock,
  Trophy,
  Star
} from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';

const ProgressTracker: React.FC = () => {
  const { subjects, badges, assessments, assignments } = useStudentData();

  const completedAssessments = assessments.filter(a => a.status === 'completed');
  const earnedBadges = badges.filter(b => b.earned);
  const overallProgress = Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length);

  // Mock data for charts
  const weeklyProgress = [
    { week: 'Week 1', progress: 45 },
    { week: 'Week 2', progress: 62 },
    { week: 'Week 3', progress: 78 },
    { week: 'Week 4', progress: overallProgress }
  ];

  const upcomingDeadlines = [
    { title: 'Data Structures Assignment', date: '2025-02-15', type: 'assignment' },
    { title: 'Algorithms Quiz', date: '2025-02-18', type: 'assessment' },
    { title: 'Database Project', date: '2025-02-22', type: 'assignment' },
    { title: 'Software Engineering Exam', date: '2025-02-28', type: 'exam' }
  ];

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-blue-400" />
            <span className="text-3xl font-bold text-white">{overallProgress}%</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Overall Progress</h3>
          <p className="text-blue-200 text-sm">+12% from last month</p>
        </div>

        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8 text-purple-400" />
            <span className="text-3xl font-bold text-white">{earnedBadges.length}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Badges Earned</h3>
          <p className="text-purple-200 text-sm">{badges.length - earnedBadges.length} remaining</p>
        </div>

        <div className="bg-gradient-to-r from-green-600/20 to-teal-600/20 border border-green-500/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 text-green-400" />
            <span className="text-3xl font-bold text-white">{completedAssessments.length}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Tests Completed</h3>
          <p className="text-green-200 text-sm">
            Avg: {completedAssessments.length > 0 ? 
              Math.round(completedAssessments.reduce((acc, a) => acc + (a.score || 0), 0) / completedAssessments.length) 
              : 0}%
          </p>
        </div>

        <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-orange-400" />
            <span className="text-3xl font-bold text-white">4</span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">Deadlines</h3>
          <p className="text-orange-200 text-sm">Next: Feb 15</p>
        </div>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Progress */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Subject Progress</span>
          </h3>
          
          <div className="space-y-4">
            {subjects.map((subject) => (
              <div key={subject.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 bg-gradient-to-r ${subject.color} rounded-lg flex items-center justify-center text-sm`}>
                      {subject.icon}
                    </div>
                    <span className="text-white font-medium">{subject.name}</span>
                  </div>
                  <span className="text-slate-400 font-medium">{subject.progress}%</span>
                </div>
                <div className="bg-slate-600 rounded-full h-2">
                  <div
                    className={`h-2 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-300`}
                    style={{ width: `${subject.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Weekly Progress</span>
          </h3>
          
          <div className="space-y-4">
            {weeklyProgress.map((week, index) => (
              <div key={week.week} className="flex items-center space-x-4">
                <div className="w-16 text-slate-400 text-sm">{week.week}</div>
                <div className="flex-1 bg-slate-600 rounded-full h-3">
                  <div
                    className="h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${week.progress}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
                <div className="w-12 text-white font-medium text-sm">{week.progress}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges and Achievements */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
          <Trophy className="w-5 h-5" />
          <span>Badges & Achievements</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                badge.earned
                  ? 'bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-yellow-500/50'
                  : 'bg-slate-700/30 border-slate-600/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                  badge.earned ? 'bg-yellow-500/20' : 'bg-slate-600/50'
                }`}>
                  {badge.earned ? badge.icon : '🔒'}
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${badge.earned ? 'text-yellow-400' : 'text-slate-400'}`}>
                    {badge.title}
                  </h4>
                  <p className="text-slate-500 text-sm">{badge.description}</p>
                  {badge.earned && badge.earnedDate && (
                    <p className="text-xs text-yellow-500 mt-1">
                      Earned {new Date(badge.earnedDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Upcoming Deadlines</span>
        </h3>
        
        <div className="space-y-4">
          {upcomingDeadlines.map((deadline, index) => {
            const isUrgent = new Date(deadline.date).getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000;
            const Icon = deadline.type === 'assignment' ? FileText : 
                        deadline.type === 'assessment' ? Target : 
                        Calendar;
            
            return (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  isUrgent
                    ? 'bg-red-500/10 border-red-500/20'
                    : 'bg-slate-700/30 border-slate-600/50'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    isUrgent ? 'bg-red-500/20' : 'bg-slate-600/50'
                  }`}>
                    <Icon className={`w-5 h-5 ${isUrgent ? 'text-red-400' : 'text-slate-400'}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{deadline.title}</h4>
                    <p className={`text-sm ${isUrgent ? 'text-red-400' : 'text-slate-400'}`}>
                      {deadline.type.charAt(0).toUpperCase() + deadline.type.slice(1)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${isUrgent ? 'text-red-400' : 'text-white'}`}>
                    {new Date(deadline.date).toLocaleDateString()}
                  </p>
                  <p className={`text-sm ${isUrgent ? 'text-red-500' : 'text-slate-500'}`}>
                    {Math.ceil((new Date(deadline.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;