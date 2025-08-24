import React, { useState } from 'react';
import { ArrowLeft, BookOpen, FileText, ClipboardCheck, ChevronRight } from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';
import SubjectList from './SubjectList';
import NoteViewer from './NoteViewer';
import AssignmentViewer from './AssignmentViewer';

type ViewMode = 'subjects' | 'notes' | 'assignments' | 'assessments';

interface BreadcrumbItem {
  label: string;
  mode: ViewMode;
  subjectId?: string;
}

const LearningCenter: React.FC = () => {
  const { subjects } = useStudentData();
  const [currentView, setCurrentView] = useState<ViewMode>('subjects');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  
  const breadcrumbs: BreadcrumbItem[] = [
    { label: 'Learning Center', mode: 'subjects' },
  ];

  if (selectedSubject) {
    const subject = subjects.find(s => s.id === selectedSubject);
    if (subject) {
      breadcrumbs.push({ label: subject.name, mode: 'notes', subjectId: selectedSubject });
    }
  }

  if (selectedNote && currentView === 'notes') {
    breadcrumbs.push({ label: 'Notes', mode: 'notes' });
  }

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    setCurrentView(item.mode);
    if (item.mode === 'subjects') {
      setSelectedSubject(null);
      setSelectedNote(null);
    } else if (item.subjectId) {
      setSelectedSubject(item.subjectId);
      setSelectedNote(null);
    }
  };

  const handleSubjectSelect = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setCurrentView('notes');
  };

  const handleBackToSubjects = () => {
    setCurrentView('subjects');
    setSelectedSubject(null);
    setSelectedNote(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'subjects':
        return <SubjectList onSubjectSelect={handleSubjectSelect} />;
      case 'notes':
        if (selectedSubject) {
          return <NoteViewer subjectId={selectedSubject} onBack={handleBackToSubjects} />;
        }
        return <SubjectList onSubjectSelect={handleSubjectSelect} />;
      case 'assignments':
        if (selectedSubject) {
          return <AssignmentViewer subjectId={selectedSubject} onBack={handleBackToSubjects} />;
        }
        return <SubjectList onSubjectSelect={handleSubjectSelect} />;
      default:
        return <SubjectList onSubjectSelect={handleSubjectSelect} />;
    }
  };

  const subject = selectedSubject ? subjects.find(s => s.id === selectedSubject) : null;

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4">
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={index}>
              <button
                onClick={() => handleBreadcrumbClick(item)}
                className={`hover:text-blue-400 transition-colors ${
                  index === breadcrumbs.length - 1 ? 'text-blue-400 font-medium' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
              {index < breadcrumbs.length - 1 && (
                <ChevronRight className="w-4 h-4 text-slate-500" />
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Subject Navigation */}
      {subject && (
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBackToSubjects}
              className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Subjects</span>
            </button>
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 bg-gradient-to-r ${subject.color} rounded-lg flex items-center justify-center text-lg`}>
                {subject.icon}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{subject.name}</h2>
                <p className="text-slate-400">{subject.code}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setCurrentView('notes')}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                currentView === 'notes'
                  ? 'bg-blue-600/20 border-blue-500/50 text-blue-400'
                  : 'bg-slate-700/30 border-slate-600/50 text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <BookOpen className="w-6 h-6 mx-auto mb-2" />
              <h3 className="font-semibold">Notes</h3>
              <p className="text-sm opacity-75">{subject.completedNotes}/{subject.totalNotes} completed</p>
            </button>
            
            <button
              onClick={() => setCurrentView('assignments')}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                currentView === 'assignments'
                  ? 'bg-purple-600/20 border-purple-500/50 text-purple-400'
                  : 'bg-slate-700/30 border-slate-600/50 text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <FileText className="w-6 h-6 mx-auto mb-2" />
              <h3 className="font-semibold">Assignments</h3>
              <p className="text-sm opacity-75">{subject.completedAssignments}/{subject.totalAssignments} completed</p>
            </button>
            
            <button
              onClick={() => setCurrentView('assessments')}
              className={`p-4 rounded-lg border transition-all duration-200 ${
                currentView === 'assessments'
                  ? 'bg-green-600/20 border-green-500/50 text-green-400'
                  : 'bg-slate-700/30 border-slate-600/50 text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <ClipboardCheck className="w-6 h-6 mx-auto mb-2" />
              <h3 className="font-semibold">Bi-Weekly Tests</h3>
              <p className="text-sm opacity-75">Auto-generated</p>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      {renderCurrentView()}
    </div>
  );
};

export default LearningCenter;