import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, ArrowLeft } from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';

interface NoteViewerProps {
  subjectId: string;
  onBack: () => void;
}

const NoteViewer: React.FC<NoteViewerProps> = ({ subjectId, onBack }) => {
  const { notes, subjects, currentSlideIndex, setCurrentSlideIndex, markNoteCompleted } = useStudentData();
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);
  
  const subjectNotes = notes.filter(note => note.subjectId === subjectId);
  const subject = subjects.find(s => s.id === subjectId);
  
  if (!subject || subjectNotes.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 text-center">
        <p className="text-slate-400">No notes available for this subject.</p>
        <button
          onClick={onBack}
          className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Back to Subjects
        </button>
      </div>
    );
  }

  const currentNote = subjectNotes[currentNoteIndex];
  const currentSlide = currentNote.slides[currentSlideIndex];
  const isLastSlide = currentSlideIndex === currentNote.slides.length - 1;
  const isFirstSlide = currentSlideIndex === 0;

  const nextSlide = () => {
    if (!isLastSlide) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else if (currentNoteIndex < subjectNotes.length - 1) {
      setCurrentNoteIndex(currentNoteIndex + 1);
      setCurrentSlideIndex(0);
    }
  };

  const prevSlide = () => {
    if (!isFirstSlide) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else if (currentNoteIndex > 0) {
      setCurrentNoteIndex(currentNoteIndex - 1);
      setCurrentSlideIndex(subjectNotes[currentNoteIndex - 1].slides.length - 1);
    }
  };

  const handleCompleteNote = () => {
    markNoteCompleted(currentNote.id);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  };

  return (
    <div className="space-y-4" onKeyDown={handleKeyPress} tabIndex={0}>
      {/* Note Header */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-white">{currentNote.title}</h2>
              <p className="text-slate-400">
                Note {currentNoteIndex + 1} of {subjectNotes.length} • Slide {currentSlideIndex + 1} of {currentNote.slides.length}
              </p>
            </div>
          </div>
          
          {!currentNote.completed && isLastSlide && (
            <button
              onClick={handleCompleteNote}
              className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Mark Complete</span>
            </button>
          )}
        </div>
      </div>

      {/* Slide Content */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl overflow-hidden">
        <div className="p-8 min-h-[500px]">
          <div className="max-w-4xl mx-auto">
            <div dangerouslySetInnerHTML={{ __html: currentSlide.content }} />
            
            {currentSlide.media && (
              <div className="mt-6">
                <img
                  src={currentSlide.media.url}
                  alt={currentSlide.media.alt || 'Slide image'}
                  className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
                />
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-slate-700/30 border-t border-slate-600/50 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={prevSlide}
              disabled={currentNoteIndex === 0 && isFirstSlide}
              className="flex items-center space-x-2 px-6 py-2 bg-slate-600 hover:bg-slate-500 disabled:bg-slate-700 disabled:opacity-50 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            
            <div className="flex items-center space-x-2">
              {currentNote.slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlideIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentSlideIndex
                      ? `bg-gradient-to-r ${subject.color}`
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextSlide}
              disabled={currentNoteIndex === subjectNotes.length - 1 && isLastSlide}
              className="flex items-center space-x-2 px-6 py-2 bg-slate-600 hover:bg-slate-500 disabled:bg-slate-700 disabled:opacity-50 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">Overall Progress</span>
          <span className="text-sm text-slate-400">
            {Math.round(((currentNoteIndex * currentNote.slides.length + currentSlideIndex + 1) / 
            (subjectNotes.length * currentNote.slides.length)) * 100)}%
          </span>
        </div>
        <div className="bg-slate-600 rounded-full h-2">
          <div
            className={`h-2 bg-gradient-to-r ${subject.color} rounded-full transition-all duration-300`}
            style={{
              width: `${((currentNoteIndex * currentNote.slides.length + currentSlideIndex + 1) / 
                (subjectNotes.length * currentNote.slides.length)) * 100}%`
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default NoteViewer;