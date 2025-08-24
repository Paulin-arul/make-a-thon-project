import React, { createContext, useContext, useState } from 'react';

interface Subject {
  id: string;
  name: string;
  code: string;
  icon: string;
  color: string;
  progress: number;
  totalNotes: number;
  completedNotes: number;
  totalAssignments: number;
  completedAssignments: number;
}

interface Note {
  id: string;
  subjectId: string;
  title: string;
  slides: NoteSlide[];
  completed: boolean;
}

interface NoteSlide {
  id: string;
  title: string;
  content: string;
  media?: {
    type: 'image' | 'video';
    url: string;
    alt?: string;
  };
}

interface Assignment {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  score?: number;
  feedback?: string;
}

interface Assessment {
  id: string;
  title: string;
  type: 'knowledge' | 'capability' | 'communication' | 'biweekly';
  status: 'available' | 'completed' | 'locked';
  score?: number;
  totalQuestions: number;
  timeLimit: number;
}

interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'exam' | 'workshop' | 'seminar' | 'announcement';
  category: string;
}

interface StudentDataContextType {
  subjects: Subject[];
  notes: Note[];
  assignments: Assignment[];
  assessments: Assessment[];
  badges: Badge[];
  events: Event[];
  currentSlideIndex: number;
  setCurrentSlideIndex: (index: number) => void;
  markNoteCompleted: (noteId: string) => void;
  submitAssignment: (assignmentId: string) => void;
  completeAssessment: (assessmentId: string, score: number) => void;
}

const StudentDataContext = createContext<StudentDataContextType | undefined>(undefined);

export const useStudentData = () => {
  const context = useContext(StudentDataContext);
  if (context === undefined) {
    throw new Error('useStudentData must be used within a StudentDataProvider');
  }
  return context;
};

export const StudentDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Mock data - in real app this would come from backend
  const subjects: Subject[] = [
    {
      id: 'cs101',
      name: 'Data Structures',
      code: 'CS 101',
      icon: '💻',
      color: 'from-blue-500 to-cyan-500',
      progress: 85,
      totalNotes: 12,
      completedNotes: 10,
      totalAssignments: 8,
      completedAssignments: 6
    },
    {
      id: 'cs201',
      name: 'Algorithms',
      code: 'CS 201',
      icon: '⚡',
      color: 'from-purple-500 to-pink-500',
      progress: 72,
      totalNotes: 15,
      completedNotes: 11,
      totalAssignments: 10,
      completedAssignments: 7
    },
    {
      id: 'cs301',
      name: 'Database Systems',
      code: 'CS 301',
      icon: '🗄️',
      color: 'from-green-500 to-teal-500',
      progress: 60,
      totalNotes: 10,
      completedNotes: 6,
      totalAssignments: 6,
      completedAssignments: 3
    },
    {
      id: 'cs401',
      name: 'Software Engineering',
      code: 'CS 401',
      icon: '🛠️',
      color: 'from-orange-500 to-red-500',
      progress: 90,
      totalNotes: 14,
      completedNotes: 13,
      totalAssignments: 9,
      completedAssignments: 8
    }
  ];

  const notes: Note[] = [
    {
      id: 'note1',
      subjectId: 'cs101',
      title: 'Introduction to Arrays',
      completed: true,
      slides: [
        {
          id: 'slide1',
          title: 'What are Arrays?',
          content: `<h2 class="text-2xl font-bold mb-4 text-blue-400">Arrays: The Foundation of Data Storage</h2>
          <p class="mb-4">An array is a collection of elements stored at contiguous memory locations. It's one of the most fundamental data structures in computer science.</p>
          <ul class="list-disc list-inside space-y-2 mb-4">
            <li>Elements are stored in sequential memory locations</li>
            <li>Direct access using index (O(1) time complexity)</li>
            <li>Fixed size in most programming languages</li>
            <li>Elements must be of the same data type</li>
          </ul>
          <div class="bg-slate-800 p-4 rounded-lg">
            <code class="text-green-400">int arr[5] = {1, 2, 3, 4, 5};</code>
          </div>`,
          media: {
            type: 'image',
            url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
            alt: 'Array visualization'
          }
        },
        {
          id: 'slide2',
          title: 'Array Operations',
          content: `<h2 class="text-2xl font-bold mb-4 text-blue-400">Common Array Operations</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="bg-slate-800 p-4 rounded-lg">
              <h3 class="font-semibold text-green-400 mb-2">Access</h3>
              <p>Time: O(1)</p>
              <code class="text-sm">arr[index]</code>
            </div>
            <div class="bg-slate-800 p-4 rounded-lg">
              <h3 class="font-semibold text-yellow-400 mb-2">Search</h3>
              <p>Time: O(n)</p>
              <code class="text-sm">Linear Search</code>
            </div>
            <div class="bg-slate-800 p-4 rounded-lg">
              <h3 class="font-semibold text-red-400 mb-2">Insert</h3>
              <p>Time: O(n)</p>
              <code class="text-sm">Shift elements</code>
            </div>
            <div class="bg-slate-800 p-4 rounded-lg">
              <h3 class="font-semibold text-purple-400 mb-2">Delete</h3>
              <p>Time: O(n)</p>
              <code class="text-sm">Shift elements</code>
            </div>
          </div>`
        },
        {
          id: 'slide3',
          title: 'Summary',
          content: `<h2 class="text-2xl font-bold mb-4 text-blue-400">Key Takeaways</h2>
          <div class="bg-gradient-to-r from-blue-900/50 to-purple-900/50 p-6 rounded-lg border border-blue-500/30">
            <ul class="space-y-3">
              <li class="flex items-start space-x-3">
                <span class="text-green-400 mt-1">✓</span>
                <span>Arrays provide constant-time access to elements</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-green-400 mt-1">✓</span>
                <span>Memory efficient due to contiguous storage</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-yellow-400 mt-1">⚠</span>
                <span>Fixed size limitation in static arrays</span>
              </li>
              <li class="flex items-start space-x-3">
                <span class="text-yellow-400 mt-1">⚠</span>
                <span>Expensive insertion and deletion operations</span>
              </li>
            </ul>
          </div>`
        }
      ]
    }
  ];

  const assignments: Assignment[] = [
    {
      id: 'assign1',
      subjectId: 'cs101',
      title: 'Implement Array Operations',
      description: 'Create a program that implements basic array operations including insertion, deletion, and searching.',
      dueDate: '2025-02-15',
      status: 'pending'
    },
    {
      id: 'assign2',
      subjectId: 'cs201',
      title: 'Algorithm Analysis',
      description: 'Analyze the time and space complexity of sorting algorithms.',
      dueDate: '2025-02-20',
      status: 'submitted',
      score: 92,
      feedback: 'Excellent analysis of time complexity. Consider edge cases in space complexity.'
    }
  ];

  const assessments: Assessment[] = [
    {
      id: 'knowledge1',
      title: 'Knowledge Test - Data Structures',
      type: 'knowledge',
      status: 'available',
      totalQuestions: 20,
      timeLimit: 30
    },
    {
      id: 'capability1',
      title: 'Capability Assessment',
      type: 'capability',
      status: 'completed',
      score: 88,
      totalQuestions: 15,
      timeLimit: 45
    },
    {
      id: 'communication1',
      title: 'Communication Skills Test',
      type: 'communication',
      status: 'available',
      totalQuestions: 10,
      timeLimit: 20
    }
  ];

  const badges: Badge[] = [
    {
      id: 'badge1',
      title: 'Quick Learner',
      description: 'Completed 5 notes in a day',
      icon: '⚡',
      earned: true,
      earnedDate: '2025-01-10'
    },
    {
      id: 'badge2',
      title: 'Assignment Master',
      description: 'Submitted 10 assignments',
      icon: '📝',
      earned: true,
      earnedDate: '2025-01-05'
    },
    {
      id: 'badge3',
      title: 'Test Champion',
      description: 'Score above 90% in 3 tests',
      icon: '🏆',
      earned: false
    }
  ];

  const events: Event[] = [
    {
      id: 'event1',
      title: 'Midterm Examinations',
      description: 'Semester midterm exams begin',
      date: '2025-02-25',
      type: 'exam',
      category: 'Academic'
    },
    {
      id: 'event2',
      title: 'Tech Workshop: React.js',
      description: 'Interactive workshop on modern React development',
      date: '2025-02-18',
      type: 'workshop',
      category: 'Technology'
    },
    {
      id: 'event3',
      title: 'Career Fair 2025',
      description: 'Meet with top tech companies and explore opportunities',
      date: '2025-03-05',
      type: 'seminar',
      category: 'Career'
    }
  ];

  const markNoteCompleted = (noteId: string) => {
    // In real app, this would make an API call
    console.log(`Note ${noteId} marked as completed`);
  };

  const submitAssignment = (assignmentId: string) => {
    // In real app, this would make an API call
    console.log(`Assignment ${assignmentId} submitted`);
  };

  const completeAssessment = (assessmentId: string, score: number) => {
    // In real app, this would make an API call
    console.log(`Assessment ${assessmentId} completed with score ${score}`);
  };

  return (
    <StudentDataContext.Provider
      value={{
        subjects,
        notes,
        assignments,
        assessments,
        badges,
        events,
        currentSlideIndex,
        setCurrentSlideIndex,
        markNoteCompleted,
        submitAssignment,
        completeAssessment,
      }}
    >
      {children}
    </StudentDataContext.Provider>
  );
};