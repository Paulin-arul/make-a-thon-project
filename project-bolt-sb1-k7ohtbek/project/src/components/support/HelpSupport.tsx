import React, { useState } from 'react';
import { 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  Phone, 
  Search,
  ChevronDown,
  ChevronUp,
  Send
} from 'lucide-react';

const HelpSupport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [supportForm, setSupportForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium'
  });

  const faqs = [
    {
      id: '1',
      question: 'How do I access my course materials?',
      answer: 'Navigate to the Learning Center from the sidebar. Select your subject to view notes, assignments, and assessments. All materials are available inline without downloads.'
    },
    {
      id: '2',
      question: 'How are assessments graded?',
      answer: 'Assessments are automatically graded upon submission. You\'ll see your score immediately along with explanations for each question. Major assessments unlock the Learning Center features.'
    },
    {
      id: '3',
      question: 'Can I retake assessments?',
      answer: 'Major assessments (Knowledge, Capability, Communication) can only be taken once. However, bi-weekly assessments can be retaken if needed. Check with your instructor for specific policies.'
    },
    {
      id: '4',
      question: 'How do I submit assignments?',
      answer: 'Go to Learning Center > Select Subject > Assignments. Click on an assignment to view details and submit your work. You can upload files or type responses directly in the platform.'
    },
    {
      id: '5',
      question: 'What browsers are supported?',
      answer: 'The platform works best on modern browsers: Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+. Make sure JavaScript is enabled and cookies are allowed.'
    },
    {
      id: '6',
      question: 'How do I track my progress?',
      answer: 'Visit the Progress Tracker section to see detailed analytics of your performance, earned badges, upcoming deadlines, and subject-wise progress charts.'
    },
    {
      id: '7',
      question: 'Can I change my profile information?',
      answer: 'Yes, go to Profile section where you can update your email and phone number. Academic information like roll number and class cannot be changed and must be updated by administration.'
    },
    {
      id: '8',
      question: 'How do I reset my password?',
      answer: 'Currently password reset must be done through your system administrator. Contact support with your username and we\'ll help you reset your password securely.'
    }
  ];

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Support request submitted! We\'ll get back to you soon.');
    setSupportForm({
      name: '',
      email: '',
      subject: '',
      message: '',
      priority: 'medium'
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-white mb-2">Help & Support</h2>
        <p className="text-blue-200 mb-4">Get help with your learning journey</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <MessageCircle className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Live Chat</p>
            <p className="text-slate-400 text-sm">Mon-Fri 9AM-5PM</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Mail className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Email Support</p>
            <p className="text-slate-400 text-sm">24-48 hour response</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Phone className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <p className="text-white font-semibold">Phone Support</p>
            <p className="text-slate-400 text-sm">Emergency only</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* FAQs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
              <HelpCircle className="w-6 h-6" />
              <span>Frequently Asked Questions</span>
            </h3>
            
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
              />
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredFAQs.length === 0 ? (
                <div className="text-center py-8">
                  <HelpCircle className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400">No FAQs found matching your search.</p>
                </div>
              ) : (
                filteredFAQs.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-slate-700/30 border border-slate-600/50 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-700/50 transition-colors"
                    >
                      <span className="font-semibold text-white">{faq.question}</span>
                      {expandedFAQ === faq.id ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </button>
                    {expandedFAQ === faq.id && (
                      <div className="px-6 pb-4 border-t border-slate-600/50 bg-slate-800/30">
                        <p className="text-slate-300 leading-relaxed pt-4">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="space-y-6">
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Support</span>
            </h3>

            <form onSubmit={handleSupportSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={supportForm.name}
                  onChange={(e) => setSupportForm({ ...supportForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={supportForm.email}
                  onChange={(e) => setSupportForm({ ...supportForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={supportForm.subject}
                  onChange={(e) => setSupportForm({ ...supportForm, subject: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
                  placeholder="Brief subject line"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Priority</label>
                <select
                  value={supportForm.priority}
                  onChange={(e) => setSupportForm({ ...supportForm, priority: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  required
                  rows={4}
                  value={supportForm.message}
                  onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400 resize-none"
                  placeholder="Describe your issue or question in detail..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
            <div className="space-y-3">
              <a
                href="#"
                className="block p-3 bg-slate-700/30 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <HelpCircle className="w-5 h-5 text-blue-400" />
                  <span className="text-white">User Guide</span>
                </div>
              </a>
              <a
                href="#"
                className="block p-3 bg-slate-700/30 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-green-400" />
                  <span className="text-white">Live Chat</span>
                </div>
              </a>
              <a
                href="#"
                className="block p-3 bg-slate-700/30 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <span className="text-white">Email Support</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;