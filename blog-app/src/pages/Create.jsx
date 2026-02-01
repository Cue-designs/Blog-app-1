import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const Create = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { addPost, user } = useContext(BlogContext);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (title && content && user) {
      addPost({ title, content, author: user });
      navigate('/');
    }
  };

  if (!user) return <p className="text-red-500">Please login to create posts.</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 dark:text-gray-200">Create Post</h2>
      <label className="block text-sm font-medium mb-2 dark:text-gray-300">Title</label>
      <input 
        type="text" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Title" 
        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded mb-4 dark:bg-gray-700 dark:text-gray-200"
      />
      <label className="block text-sm font-medium mb-2 dark:text-gray-300">Content</label>
      <ReactQuill 
        value={content} 
        onChange={setContent} 
        className="mb-4 dark:text-gray-200"
        theme="snow"
      />
      <button 
        onClick={handleSubmit} 
        className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
      >
        Submit
      </button>
    </div>
  );
};

export default Create;