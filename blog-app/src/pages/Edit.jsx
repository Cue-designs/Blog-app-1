import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const Edit = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { posts, updatePost, user } = useContext(BlogContext);
  const navigate = useNavigate();

  useEffect(() => {
    const post = posts.find(p => p._id === id);
    if (post) {
      setTitle(post.title);
      setContent(post.content);
    }
  }, [id, posts]);

  const handleSubmit = () => {
    if (title && content) {
      updatePost(id, { title, content, author: user });
      navigate('/');
    }
  };

  if (!user) return <p className="text-red-500">Please login to edit posts.</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 dark:text-gray-200">Edit Post</h2>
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
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Update
      </button>
    </div>
  );
};

export default Edit;