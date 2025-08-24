import React, { useState } from 'react';
import { 
  Brain, 
  Zap, 
  MessageSquare, 
  FileText, 
  Clock, 
  Play, 
  CheckCircle, 
  Lock,
  Trophy,
  Target
} from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';
import AssessmentModal from './AssessmentModal';

const Assessments: React.FC = () => {
  const { assessments } = useStudentData();
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);

  const getAssessmentIcon = (type: string) => {
    switch (type) {
      case 'knowledge': return Brain;
      case 'capability': return Zap;
      case 'communication': return MessageSquare;
      case 'biweekly': return FileText;
      default: return Target;
    }
  };

  const getAssessmentColor = (type: string) => {
    switch (type) {
      case 'knowledge': return 'from-blue-500 to-cyan-500';
      case 'capability': return 'from-purple-500 to-pink-500';
      case 'communication': return 'from-green-500 to-teal-500';
      case 'biweekly': return 'from-orange-500 to-red-500';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'completed': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'locked': return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return Play;
      case 'completed': return CheckCircle;
      case 'locked': return Lock;
      default: return Clock;
    }
  };

  const groupedAssessments = {
    major: assessments.filter(a => ['knowledge', 'capability', 'communication'].includes(a.type)),
    biweekly: assessments.filter(a => a.type === 'biweekly')
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-white mb-2">Assessment Center</h2>
        <p className="text-purple-200 mb-4">Test your knowledge and track your progress</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{assessments.filter(a => a.status === 'completed').length}</p>
            <p className="text-slate-400">Completed</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{assessments.filter(a => a.status === 'available').length}</p>
            <p className="text-slate-400">Available</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">
              {assessments.filter(a => a.status === 'completed' && a.score).reduce((avg, a) => avg + (a.score || 0), 0) / 
               assessments.filter(a => a.status === 'completed' && a.score).length || 0}%
            </p>
            <p className="text-slate-400">Avg Score</p>
          </div>
        </div>
      </div>

      {/* Major Assessments */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <Brain className="w-6 h-6" />
          <span>Major Assessments</span>
        </h3>
        <p className="text-slate-400 mb-6">Complete these assessments to unlock the Learning Center</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groupedAssessments.major.map((assessment) => {
            const Icon = getAssessmentIcon(assessment.type);
            const StatusIcon = getStatusIcon(assessment.status);
            
            return (
              <div
                key={assessment.id}
                className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${getAssessmentColor(assessment.type)} rounded-2xl flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(assessment.status)}`}>
                    <StatusIcon className="w-3 h-3 inline mr-1" />
                    {assessment.status.charAt(0).toUpperCase() + assessment.status.slice(1)}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-white mb-2">{assessment.title}</h4>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Questions:</span>
                    <span className="text-white">{assessment.totalQuestions}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Time Limit:</span>
                    <span className="text-white">{assessment.timeLimit} minutes</span>
                  </div>
                  {assessment.score !== undefined && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Score:</span>
                      <span className="text-green-400 font-semibold">{assessment.score}%</span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setSelectedAssessment(assessment.id)}
                  disabled={assessment.status === 'locked'}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                    assessment.status === 'locked'
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : assessment.status === 'completed'
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : `bg-gradient-to-r ${getAssessmentColor(assessment.type)} hover:scale-105 text-white`
                  }`}
                >
                  <StatusIcon className="w-4 h-4" />
                  <span>
                    {assessment.status === 'locked' ? 'Locked' :
                     assessment.status === 'completed' ? 'Review' : 'Start Test'}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bi-Weekly Assessments */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <FileText className="w-6 h-6" />
          <span>Bi-Weekly Assessments</span>
        </h3>
        <p className="text-slate-400 mb-6">Auto-generated assessments based on your recent learning progress</p>
        
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <div className="text-center py-8">
            <FileText className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-white mb-2">No Bi-Weekly Assessments Available</h4>
            <p className="text-slate-400 mb-4">
              Complete more notes and assignments to generate personalized assessments
            </p>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-blue-300 text-sm">
                💡 Tip: Bi-weekly assessments are automatically created based on your learning progress
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Assessment Modal */}
      {selectedAssessment && (
        <AssessmentModal
          assessmentId={selectedAssessment}
          onClose={() => setSelectedAssessment(null)}
        />
      )}
    </div>
  );
};

export default Assessments;