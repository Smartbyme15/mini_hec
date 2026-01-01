import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';

const AuthLayout = ({ initialMode = 'login' }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');

  return (
    <div className="min-h-screen bg-white">
      {/* Header with background image */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-5xl font-bold text-amber-900 mb-4">
            {isLogin ? 'Account' : 'Sign up'}
          </h1>
          <div className="flex items-center gap-2 text-amber-800">
            <span className="cursor-pointer hover:underline">Home</span>
            <span>›</span>
            <span>{isLogin ? 'Account' : 'Sign up'}</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-xl mx-auto px-4 py-12">
        {isLogin ? (
          <Login switchToSignup={() => setIsLogin(false)} />
        ) : (
          <Signup switchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default AuthLayout;