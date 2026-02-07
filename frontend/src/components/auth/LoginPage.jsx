import React, { useState } from 'react';
import { LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

// Single Responsibility Principle: Only handles login UI and form logic
// Open/Closed Principle: Can be extended with new login methods without modification
const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Dependency Inversion: Depends on useAuth abstraction
  const { loading, error, signIn, clearError } = useAuth();

  // Single Responsibility: Handle form submission
  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    clearError();
    await signIn(email, password);
  };

  // Single Responsibility: Handle demo login
  const handleDemoLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setTimeout(() => handleLogin(), 100);
  };

  // Interface Segregation: Render method focused only on UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100 backdrop-blur-sm transition-all duration-300 hover:shadow-3xl hover:-translate-y-1">
        <LoginHeader />
        
        <LoginForm
          email={email}
          password={password}
          showPassword={showPassword}
          loading={loading}
          error={error}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onTogglePassword={() => setShowPassword(!showPassword)}
          onSubmit={handleLogin}
        />

        <DemoAccounts onDemoLogin={handleDemoLogin} loading={loading} />
      </div>
    </div>
  );
};

// Single Responsibility: Header component
const LoginHeader = () => (
  <div className="text-center mb-8">
    <div className="mx-auto w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
      <LogIn className="text-white" size={32} />
    </div>
    <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
    <p className="text-gray-600">Sign in to your collaborative workspace</p>
  </div>
);

// Single Responsibility: Form component
const LoginForm = ({ 
  email, 
  password, 
  showPassword, 
  loading, 
  error, 
  onEmailChange, 
  onPasswordChange, 
  onTogglePassword, 
  onSubmit 
}) => (
  <form onSubmit={onSubmit} className="space-y-6">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Email Address
      </label>
      <div className="relative">
        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="Enter your email"
          required
        />
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Password
      </label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => onPasswordChange(e.target.value)}
          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
          placeholder="Enter your password"
          required
        />
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>

    {error && (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm animate-fade-in">
        {error}
      </div>
    )}

    <button
      type="submit"
      disabled={loading}
      className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium btn-scale"
    >
      {loading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          Signing in...
        </div>
      ) : (
        'Sign In'
      )}
    </button>
  </form>
);

// Single Responsibility: Demo accounts component
const DemoAccounts = ({ onDemoLogin, loading }) => {
  const demoUsers = [
    { email: 'john@example.com', name: 'John Doe' },
    { email: 'jane@example.com', name: 'Jane Smith' },
    { email: 'bob@example.com', name: 'Bob Wilson' }
  ];

  return (
    <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
      <p className="text-sm font-medium text-gray-700 mb-4">Quick Demo Access:</p>
      <div className="space-y-2">
        {demoUsers.map((demo) => (
          <button
            key={demo.email}
            onClick={() => onDemoLogin(demo.email, '123456')}
            className="w-full text-left px-3 py-2 text-xs bg-white border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-all duration-200 card-hover"
            disabled={loading}
          >
            <div className="font-medium text-gray-700">{demo.name}</div>
            <div className="text-gray-500">{demo.email}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default LoginPage;
