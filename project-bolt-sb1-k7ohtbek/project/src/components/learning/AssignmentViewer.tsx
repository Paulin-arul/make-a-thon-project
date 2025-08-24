import React, { useState } from 'react';
import { ArrowLeft, Upload, Save, Send, Clock, CheckCircle } from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';

interface AssignmentViewerProps {
  subjectId: string;
  onBack: () => void;
}

const AssignmentViewer: React.FC<AssignmentViewerProps> = ({ subjectId, onBack }) => {
  const { assignments, subjects, submitAssignment } = useStudentData();
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);
  const [workText, setWorkText] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  
  const subjectAssignments = assignments.filter(assignment => assignment.subjectId === subjectId);
  const subject = subjects.find(s => s.id === subjectId);
  
  if (!subject) return null;

  const selectedAssignmentData = selectedAssignment ? 
    subjectAssignments.find(a => a.id === selectedAssignment) : null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleSubmit = () => {
    if (selectedAssignment) {
      submitAssignment(selectedAssignment);
      // Reset form
      setWorkText('');
      setUploadedFile(null);
      alert('Assignment submitted successfully!');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'submitted': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'graded': return 'text-green-400 bg-green-400/10 border-green-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  if (selectedAssignmentData) {
    return (
      <div className="space-y-6">
        {/* Assignment Header */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setSelectedAssignment(null)}
              className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Assignments</span>
            </button>
            <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(selectedAssignmentData.status)}`}>
              {selectedAssignmentData.status.charAt(0).toUpperCase() + selectedAssignmentData.status.slice(1)}
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">{selectedAssignmentData.title}</h2>
          <div className="flex items-center space-x-6 text-slate-400">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Due: {new Date(selectedAssignmentData.dueDate).toLocaleDateString()}</span>
              {isOverdue(selectedAssignmentData.dueDate) && selectedAssignmentData.status === 'pending' && (
                <span className="text-red-400 text-sm">(Overdue)</span>
              )}
            </div>
            {selectedAssignmentData.score && (
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-green-400">Score: {selectedAssignmentData.score}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Assignment Content */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Assignment Description</h3>
          <div className="bg-slate-700/30 rounded-lg p-6 mb-6">
            <p className="text-slate-300 leading-relaxed">{selectedAssignmentData.description}</p>
          </div>

          {selectedAssignmentData.feedback && (
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3">Teacher Feedback</h4>
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <p className="text-green-300">{selectedAssignmentData.feedback}</p>
              </div>
            </div>
          )}

          {selectedAssignmentData.status === 'pending' && (
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Submit Your Work</h4>
              
              {/* Text Submission */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Written Response
                </label>
                <textarea
                  value={workText}
                  onChange={(e) => setWorkText(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 resize-none"
                  placeholder="Type your assignment response here..."
                />
              </div>

              {/* File Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  File Attachment (Optional)
                </label>
                <div className="border-2 border-dashed border-slate-600/50 rounded-lg p-6 text-center hover:border-slate-500/50 transition-colors">
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                    accept=".pdf,.doc,.docx,.txt,.zip"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-slate-400">
                      {uploadedFile ? uploadedFile.name : 'Click to upload a file'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">PDF, DOC, TXT, ZIP (Max 10MB)</p>
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => {
                    // Save draft functionality
                    alert('Draft saved!');
                  }}
                  className="px-6 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Draft</span>
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!workText.trim() && !uploadedFile}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-600 disabled:to-slate-700 disabled:opacity-50 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Assignment</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Assignments</h2>
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Subject</span>
          </button>
        </div>
      </div>

      {/* Assignments List */}
      <div className="grid gap-6">
        {subjectAssignments.length === 0 ? (
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 text-center">
            <p className="text-slate-400">No assignments available for this subject.</p>
          </div>
        ) : (
          subjectAssignments.map((assignment) => (
            <div
              key={assignment.id}
              onClick={() => setSelectedAssignment(assignment.id)}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:transform hover:scale-[1.02] transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {assignment.title}
                </h3>
                <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(assignment.status)}`}>
                  {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                </div>
              </div>
              
              <p className="text-slate-400 mb-4">{assignment.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-slate-400 text-sm">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  </div>
                  {isOverdue(assignment.dueDate) && assignment.status === 'pending' && (
                    <span className="text-red-400 text-sm font-medium">Overdue</span>
                  )}
                </div>
                
                {assignment.score && (
                  <div className="flex items-center space-x-1 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span className="font-semibold">{assignment.score}%</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AssignmentViewer;