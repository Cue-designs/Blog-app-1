import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token')); // Persist token
  const [darkMode, setDarkMode] = useState(false);
  axios.defaults.baseURL = 'http://localhost:5000/api'; // Adjust for production
  axios.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : '';

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('/posts');
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPosts();
  }, []);

  const addPost = async (newPost) => {
    try {
      const res = await axios.post('/posts', newPost);
      setPosts([res.data, ...posts]);
    } catch (err) {
      console.error(err);
    }
  };

  const updatePost = async (id, updatedPost) => {
    try {
      const res = await axios.put(`/posts/${id}`, updatedPost);
      setPosts(posts.map(post => (post._id === id ? res.data : post)));
    } catch (err) {
      console.error(err);
    }
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(`/posts/${id}`);
      setPosts(posts.filter(post => post._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const register = async (username, password) => {
    try {
      const res = await axios.post('/auth/register', { username, password });
      setToken(res.data.token);
      setUser(username); // Simplify, or fetch user details
    } catch (err) {
      console.error(err.response.data.msg);
    }
  };

  const login = async (username, password) => {
    try {
      const res = await axios.post('/auth/login', { username, password });
      setToken(res.data.token);
      setUser(username);
    } catch (err) {
      console.error(err.response.data.msg);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };
  
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);


  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost, user, register, login, logout, darkMode, toggleDarkMode }}>
      {children}
    </BlogContext.Provider>
  );
};