import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import useNotes from '../../hooks/useNotes';

// Single Responsibility Principle: Only handles note creation form
// Open/Closed Principle: Can be extended with validation without modification
const CreateNoteForm = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  
  // Dependency Inversion: Depends on useNotes abstraction
  const { createNote } = useNotes();

  // Single Responsibility: Handle form submission
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!isValidForm()) return;

    setIsCreating(true);
    try {
      await createNote({ 
        title: title.trim(), 
        content: content.trim() 
      });
      
      resetForm();
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Error creating note:', error);
      // Could add error handling here
    } finally {
      setIsCreating(false);
    }
  };

  // Single Responsibility: Form validation
  const isValidForm = () => {
    return title.trim() && content.trim();
  };

  // Single Responsibility: Reset form state
  const resetForm = () => {
    setTitle('');
    setContent('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-indigo-200 animate-fade-in">
      <FormHeader onClose={onClose} />
      
      <CreateNoteFormContent
        title={title}
        content={content}
        isCreating={isCreating}
        isValid={isValidForm()}
        onTitleChange={setTitle}
        onContentChange={setContent}
        onSubmit={handleCreate}
        onCancel={onClose}
      />
    </div>
  );
};

// Single Responsibility: Form header component
const FormHeader = ({ onClose }) => (
  <div className="flex justify-between items-center mb-6">
    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
      <Plus size={24} className="text-indigo-600" />
      Create New Note
    </h3>
    <button
      onClick={onClose}
      className="text-gray-400 hover:text-gray-600 transition-colors duration-200 btn-scale"
    >
      <X size={24} />
    </button>
  </div>
);

// Single Responsibility: Form content component
// Interface Segregation: Receives only props it needs
const CreateNoteFormContent = ({
  title,
  content,
  isCreating,
  isValid,
  onTitleChange,
  onContentChange,
  onSubmit,
  onCancel
}) => (
  <form onSubmit={onSubmit} className="space-y-4">
    <FormField
      label="Note Title"
      type="input"
      value={title}
      onChange={onTitleChange}
      placeholder="Enter a descriptive title..."
      required
    />

    <FormField
      label="Content"
      type="textarea"
      value={content}
      onChange={onContentChange}
      placeholder="Start writing your note..."
      required
    />

    <FormActions
      isCreating={isCreating}
      isValid={isValid}
      contentLength={content.length}
      onCancel={onCancel}
    />
  </form>
);

// Single Responsibility: Reusable form field component
// Open/Closed Principle: Can handle different input types
const FormField = ({ label, type, value, onChange, placeholder, required }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    {type === 'textarea' ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all duration-200"
        placeholder={placeholder}
        required={required}
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
        placeholder={placeholder}
        required={required}
      />
    )}
  </div>
);

// Single Responsibility: Form action buttons
const FormActions = ({ isCreating, isValid, contentLength, onCancel }) => (
  <div className="flex items-center justify-between">
    <div className="text-sm text-gray-500">
      {contentLength} characters
    </div>
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200 btn-scale"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={isCreating || !isValid}
        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 btn-scale"
      >
        {isCreating ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            Creating...
          </>
        ) : (
          <>
            <Plus size={16} />
            Create Note
          </>
        )}
      </button>
    </div>
  </div>
);

export default CreateNoteForm;
