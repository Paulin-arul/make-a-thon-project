import React, { useState, useEffect } from 'react';
import { X, Clock, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';

interface AssessmentModalProps {
  assessmentId: string;
  onClose: () => void;
}

// Mock assessment data
const mockQuestions = {
  knowledge1: [
    {
      id: '1',
      question: 'What is the time complexity of accessing an element in an array by index?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
      correct: 0,
      explanation: 'Array access by index is constant time O(1) because elements are stored in contiguous memory locations.'
    },
    {
      id: '2',
      question: 'Which data structure uses LIFO (Last In, First Out) principle?',
      options: ['Queue', 'Stack', 'Array', 'Linked List'],
      correct: 1,
      explanation: 'A Stack follows the LIFO principle where the last element added is the first one to be removed.'
    },
    {
      id: '3',
      question: 'What is the worst-case time complexity of searching in a binary search tree?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      correct: 2,
      explanation: 'In the worst case, a BST can become skewed (like a linked list), resulting in O(n) search time.'
    }
  ]
};

const AssessmentModal: React.FC<AssessmentModalProps> = ({ assessmentId, onClose }) => {
  const { assessments, completeAssessment } = useStudentData();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  
  const assessment = assessments.find(a => a.id === assessmentId);
  const questions = mockQuestions[assessmentId as keyof typeof mockQuestions] || [];
  
  useEffect(() => {
    if (!showInstructions && !showResults && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [showInstructions, showResults, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startAssessment = () => {
    setShowInstructions(false);
    setTimeLeft((assessment?.timeLimit || 30) * 60);
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    // Calculate score
    const correctAnswers = questions.reduce((acc, question, index) => {
      return acc + (answers[index] === question.correct ? 1 : 0);
    }, 0);
    
    const finalScore = Math.round((correctAnswers / questions.length) * 100);
    setScore(finalScore);
    setShowResults(true);
    
    if (assessment) {
      completeAssessment(assessment.id, finalScore);
    }
  };

  if (!assessment) return null;

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">{assessment.title}</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="space-y-6">
            <div className="bg-slate-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Instructions</h3>
              <ul className="space-y-2 text-slate-300">
                <li>• This assessment contains {assessment.totalQuestions} questions</li>
                <li>• You have {assessment.timeLimit} minutes to complete the test</li>
                <li>• Each question has only one correct answer</li>
                <li>• You can navigate between questions using the Previous/Next buttons</li>
                <li>• The test will auto-submit when time expires</li>
                <li>• Make sure you have a stable internet connection</li>
              </ul>
            </div>
            
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-blue-300 text-sm">
                💡 <strong>Tip:</strong> Read each question carefully and take your time to think through the answers.
              </p>
            </div>
            
            <div className="flex justify-end space-x-4">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={startAssessment}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all duration-200"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-2xl w-full p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Assessment Complete!</h2>
            <p className="text-slate-400">You've successfully completed the {assessment.title}</p>
          </div>
          
          <div className="bg-slate-700/50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-green-400">{score}%</p>
                <p className="text-slate-400">Your Score</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-blue-400">
                  {questions.reduce((acc, _, index) => acc + (answers[index] === questions[index].correct ? 1 : 0), 0)}
                </p>
                <p className="text-slate-400">Correct Answers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">{questions.length}</p>
                <p className="text-slate-400">Total Questions</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4 mb-6">
            <h3 className="text-lg font-semibold text-white">Review:</h3>
            {questions.map((question, index) => (
              <div key={question.id} className={`p-4 rounded-lg border ${
                answers[index] === question.correct
                  ? 'bg-green-500/10 border-green-500/20'
                  : 'bg-red-500/10 border-red-500/20'
              }`}>
                <p className="text-white font-medium mb-2">
                  Q{index + 1}: {question.question}
                </p>
                <p className={`text-sm mb-2 ${
                  answers[index] === question.correct ? 'text-green-400' : 'text-red-400'
                }`}>
                  Your answer: {question.options[answers[index]] || 'Not answered'}
                </p>
                {answers[index] !== question.correct && (
                  <p className="text-green-400 text-sm mb-2">
                    Correct answer: {question.options[question.correct]}
                  </p>
                )}
                <p className="text-slate-400 text-sm">{question.explanation}</p>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestionData = questions[currentQuestion];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-4xl w-full h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div>
            <h2 className="text-xl font-bold text-white">{assessment.title}</h2>
            <p className="text-slate-400">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-700/50 rounded-lg px-4 py-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-white font-mono">{formatTime(timeLeft)}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-3 border-b border-slate-700">
          <div className="bg-slate-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {currentQuestionData && (
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                {currentQuestionData.question}
              </h3>
              
              <div className="space-y-4">
                {currentQuestionData.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full p-4 rounded-lg border text-left transition-all duration-200 ${
                      answers[currentQuestion] === index
                        ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                        : 'bg-slate-700/30 border-slate-600 text-slate-300 hover:bg-slate-700/50 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion] === index
                          ? 'border-blue-400 bg-blue-400'
                          : 'border-slate-400'
                      }`}>
                        {answers[currentQuestion] === index && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-6 border-t border-slate-700">
          <button
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="flex items-center space-x-2 px-6 py-2 bg-slate-600 hover:bg-slate-500 disabled:bg-slate-700 disabled:opacity-50 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          
          <div className="flex items-center space-x-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  index === currentQuestion
                    ? 'bg-blue-600 text-white'
                    : answers[index] !== undefined
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          
          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-semibold transition-all duration-200"
            >
              Submit Test
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
              className="flex items-center space-x-2 px-6 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentModal;