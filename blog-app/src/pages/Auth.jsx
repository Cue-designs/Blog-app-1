import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';

const Auth = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const { login, register } = useContext(BlogContext);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (isRegister) {
      await register(username, password);
    } else {
      await login(username, password);
    }
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">{isRegister ? 'Register' : 'Login'}</h2>
      <input 
        type="text" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
        placeholder="Username" 
        className="w-full p-2 border border-gray-300 rounded mb-4"
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Password" 
        className="w-full p-2 border border-gray-300 rounded mb-4"
      />
      <button 
        onClick={handleSubmit} 
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        {isRegister ? 'Register' : 'Login'}
      </button>
      <button 
        onClick={() => setIsRegister(!isRegister)} 
        className="w-full mt-2 text-blue-500 hover:underline"
      >
        Switch to {isRegister ? 'Login' : 'Register'}
      </button>
    </div>
  );
};

export default Auth;