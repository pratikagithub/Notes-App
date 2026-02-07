import React from 'react';
import { Users, User, Circle } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

const Sidebar = () => {
  const { onlineUsers, user } = useAppContext();

  const getUserInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = (userId) => {
    // You can enhance this with actual status tracking
    return 'bg-green-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
        <div className="flex items-center gap-3">
          <Users size={24} className="text-white" />
          <div>
            <h3 className="font-bold text-white text-lg">Team Online</h3>
            <p className="text-indigo-100 text-sm">
              {onlineUsers.length} member{onlineUsers.length !== 1 ? 's' : ''} active
            </p>
          </div>
        </div>
      </div>

      {/* Online Users List */}
      <div className="p-6">
        {onlineUsers.length === 0 ? (
          <div className="text-center py-8">
            <User size={32} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 text-sm">No team members online</p>
          </div>
        ) : (
          <div className="space-y-3">
            {onlineUsers.map((onlineUser) => (
              <div
                key={onlineUser.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                  onlineUser.id === user.id 
                    ? 'bg-indigo-50 border border-indigo-200' 
                    : 'hover:bg-gray-50'
                }`}
              >
                {/* Avatar */}
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {getUserInitials(onlineUser.name)}
                    </span>
                  </div>
                  {/* Status indicator */}
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(onlineUser.id)} rounded-full border-2 border-white`}></div>
                </div>

                {/* User info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 truncate">
                      {onlineUser.name}
                    </span>
                    {onlineUser.id === user.id && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Circle size={8} className="text-green-500 fill-current" />
                    <span className="text-xs text-gray-500">Active now</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
          Updates in real-time
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
