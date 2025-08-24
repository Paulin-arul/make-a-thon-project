import React from 'react';
import { useStudentData } from '../../contexts/StudentDataContext';

interface SubjectListProps {
  onSubjectSelect: (subjectId: string) => void;
}

const SubjectList: React.FC<SubjectListProps> = ({ onSubjectSelect }) => {
  const { subjects } = useStudentData();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {subjects.map((subject) => (
        <div
          key={subject.id}
          onClick={() => onSubjectSelect(subject.id)}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-200 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-16 h-16 bg-gradient-to-r ${subject.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-200`}>
              {subject.icon}
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">{subject.progress}%</p>
              <p className="text-slate-400 text-sm">Complete</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
            {subject.name}
          </h3>
          <p className="text-slate-400 mb-4">{subject.code}</p>
          
          <div className="space-y-3">
            <div className="bg-slate-600 rounded-full h-2">
              <div
                className={`h-2 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-300`}
                style={{ width: `${subject.progress}%` }}
              ></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-2 bg-slate-700/50 rounded-lg">
                <p className="text-white font-semibold">{subject.completedNotes}/{subject.totalNotes}</p>
                <p className="text-slate-400">Notes</p>
              </div>
              <div className="text-center p-2 bg-slate-700/50 rounded-lg">
                <p className="text-white font-semibold">{subject.completedAssignments}/{subject.totalAssignments}</p>
                <p className="text-slate-400">Assignments</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SubjectList;