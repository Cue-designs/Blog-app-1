import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
import dayjs from 'dayjs';

const Post = () => {
  const { id } = useParams();
  const { posts } = useContext(BlogContext);
  const [post, setPost] = useState(null);

  useEffect(() => {
    const foundPost = posts.find(p => p._id === id);
    setPost(foundPost);
  }, [id, posts]);

  if (!post) return <p className="text-red-500">Post not found.</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4 dark:text-gray-200">{post.title}</h1>
      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
        <img 
          src="https://via.placeholder.com/40" 
          alt="Avatar" 
          className="w-10 h-10 rounded-full mr-3"
        />
        <span>By {post.author} • {dayjs(post.createdAt).format('MMMM D, YYYY')}</span>
      </div>
      <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
};

export default Post;