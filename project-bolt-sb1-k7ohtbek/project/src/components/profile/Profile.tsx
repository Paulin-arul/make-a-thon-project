import React, { useState } from 'react';
import { User, Mail, Phone, BookOpen, Edit3, Save, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useStudentData } from '../../contexts/StudentDataContext';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { subjects } = useStudentData();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user || {});

  if (!user) return null;

  const handleSave = () => {
    updateProfile(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  const editableFields = ['email', 'phone'];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">Student Profile</h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
              isEditing
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
          </button>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            <img
              src={user.profilePicture || 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200'}
              alt={user.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-500/50"
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center text-white transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
            )}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">{user.name}</h3>
            <p className="text-blue-200 mb-1">Roll No: {user.rollNo}</p>
            <p className="text-blue-200 mb-1">{user.class}</p>
            <p className="text-blue-200">{user.semester}</p>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Personal Information</span>
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Roll Number</label>
                <input
                  type="text"
                  value={user.rollNo}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white disabled:opacity-50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={isEditing ? editedUser.email : user.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border rounded-lg text-white transition-all duration-200 ${
                    isEditing
                      ? 'bg-slate-700/50 border-slate-600/50 focus:outline-none focus:ring-2 focus:ring-blue-500'
                      : 'bg-slate-700/30 border-slate-600/50 disabled:opacity-50'
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={isEditing ? editedUser.phone : user.phone}
                  onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border rounded-lg text-white transition-all duration-200 ${
                    isEditing
                      ? 'bg-slate-700/50 border-slate-600/50 focus:outline-none focus:ring-2 focus:ring-blue-500'
                      : 'bg-slate-700/30 border-slate-600/50 disabled:opacity-50'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Class</label>
                <input
                  type="text"
                  value={user.class}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Semester</label>
                <input
                  type="text"
                  value={user.semester}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white disabled:opacity-50"
                />
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end space-x-4 pt-4">
                <button
                  onClick={handleCancel}
                  className="px-6 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-200 flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Academic Information */}
        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <BookOpen className="w-5 h-5" />
            <span>Academic Information</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Enrolled Subjects</h4>
              <div className="space-y-3">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 bg-gradient-to-r ${subject.color} rounded-lg flex items-center justify-center text-lg`}>
                        {subject.icon}
                      </div>
                      <div>
                        <h5 className="font-semibold text-white">{subject.name}</h5>
                        <p className="text-slate-400 text-sm">{subject.code}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">{subject.progress}%</p>
                      <p className="text-slate-400 text-sm">Progress</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Academic Stats</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/30 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-blue-400">{subjects.length}</p>
                  <p className="text-slate-400 text-sm">Subjects</p>
                </div>
                <div className="bg-slate-700/30 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">
                    {Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length)}%
                  </p>
                  <p className="text-slate-400 text-sm">Avg Progress</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;