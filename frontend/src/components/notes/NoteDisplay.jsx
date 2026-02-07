import React from 'react';
import { Edit3, User, Calendar, FileText } from 'lucide-react';

const NoteDisplay = ({ note, onEdit }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPreviewText = (content) => {
    const maxLength = 200;
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200 hover:shadow-xl hover:border-indigo-300 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
            {note.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>{note.createdByName}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formatDate(note.updatedAt)}</span>
            </div>
            <div className="flex items-center gap-1">
              <FileText size={14} />
              <span>{note.content.length} chars</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => onEdit(note)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-all duration-200"
        >
          <Edit3 size={16} />
          Edit
        </button>
      </div>
      
      <div className="text-gray-700 whitespace-pre-wrap mb-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
        {getPreviewText(note.content)}
      </div>
      
      {note.content.length > 200 && (
        <button
          onClick={() => onEdit(note)}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors duration-200"
        >
          Read more →
        </button>
      )}
    </div>
  );
};

export default NoteDisplay;
