import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
const Navbar = () => {
  const { user, logout, darkMode, toggleDarkMode } = useContext(BlogContext);



  return (
    <nav className="bg-blue-600 dark:bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">Blog App</Link>
        <div className="flex items-center space-x-4">
          <input 
            type="text" 
            placeholder="Search posts..." 
            className="p-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200"
          />
          <Link to="/" className="hover:underline">Home</Link>
          {user ? (
            <>
              <Link to="/create" className="hover:opacity-75 hover:scale-105">Create Post</Link>
              <span>Welcome, {user}</span>
              <button onClick={logout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
            </>
          ) : (
            <Link to="/login" className="hover:underline">Login</Link>
          )}
          <button onClick={toggleDarkMode} className="text-xl">
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;