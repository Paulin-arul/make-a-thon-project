import React, { useState } from 'react';
import { Calendar, Search, Filter, Clock, MapPin, Users } from 'lucide-react';
import { useStudentData } from '../../contexts/StudentDataContext';

const EventsCirculars: React.FC = () => {
  const { events } = useStudentData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = ['all', 'Academic', 'Technology', 'Career', 'Social', 'Sports'];
  const types = ['all', 'exam', 'workshop', 'seminar', 'announcement'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesType = selectedType === 'all' || event.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'exam': return '📝';
      case 'workshop': return '🛠️';
      case 'seminar': return '🎓';
      case 'announcement': return '📢';
      default: return '📅';
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'from-red-500 to-pink-500';
      case 'workshop': return 'from-blue-500 to-cyan-500';
      case 'seminar': return 'from-purple-500 to-indigo-500';
      case 'announcement': return 'from-green-500 to-teal-500';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  const isUpcoming = (date: string) => {
    return new Date(date) >= new Date();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600/20 to-teal-600/20 border border-green-500/30 rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-white mb-2">Events & Circulars</h2>
        <p className="text-green-200 mb-4">Stay updated with the latest events and announcements</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Calendar className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{events.filter(e => isUpcoming(e.date)).length}</p>
            <p className="text-slate-400">Upcoming</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{events.filter(e => e.type === 'workshop').length}</p>
            <p className="text-slate-400">Workshops</p>
          </div>
          <div className="bg-slate-800/30 rounded-lg p-4 text-center">
            <MapPin className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{events.filter(e => e.type === 'exam').length}</p>
            <p className="text-slate-400">Exams</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-slate-400"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white appearance-none cursor-pointer"
            >
              {categories.map((category) => (
                <option key={category} value={category} className="bg-slate-800">
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="pl-10 pr-8 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white appearance-none cursor-pointer"
            >
              {types.map((type) => (
                <option key={type} value={type} className="bg-slate-800">
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.length === 0 ? (
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 text-center">
            <Calendar className="w-16 h-16 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Events Found</h3>
            <p className="text-slate-400">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 hover:transform hover:scale-[1.02] transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className={`w-16 h-16 bg-gradient-to-r ${getEventTypeColor(event.type)} rounded-2xl flex items-center justify-center text-2xl`}>
                    {getEventTypeIcon(event.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-white">{event.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isUpcoming(event.date)
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
                      }`}>
                        {isUpcoming(event.date) ? 'Upcoming' : 'Past'}
                      </span>
                    </div>
                    
                    <p className="text-slate-300 mb-3 leading-relaxed">{event.description}</p>
                    
                    <div className="flex items-center space-x-6 text-slate-400 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Filter className="w-4 h-4" />
                        <span>{event.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-white font-bold text-lg">
                    {new Date(event.date).getDate()}
                  </div>
                  <div className="text-slate-400 text-sm">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                  <div className="text-slate-500 text-xs">
                    {new Date(event.date).getFullYear()}
                  </div>
                </div>
              </div>
              
              {isUpcoming(event.date) && (
                <div className="mt-4 pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-slate-400">
                      {Math.ceil((new Date(event.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                    </div>
                    <button className={`px-4 py-2 bg-gradient-to-r ${getEventTypeColor(event.type)} hover:scale-105 text-white rounded-lg text-sm font-medium transition-all duration-200`}>
                      Learn More
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventsCirculars;