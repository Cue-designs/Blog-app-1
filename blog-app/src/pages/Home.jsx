
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';
import dayjs from 'dayjs';

const Home = () => {
  const { posts, user, deletePost } = useContext(BlogContext);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-blue-500 dark:bg-gray-700 text-white p-8 rounded-lg mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Welcome to My Blog</h1>
        <p className="text-lg">Discover insightful articles and stories and share them with everyone</p>
      </div>

      <h1 className="text-3xl font-bold mb-6 dark:text-gray-200">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map(post => (
          <div 
            key={post._id} 
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            {/* Placeholder Image */}
            <img 
              src={`https://via.placeholder.com/400x200?text=${encodeURIComponent(post.title)}`} 
              alt={post.title} 
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2 dark:text-gray-200">{post.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{post.content.substring(0, 100)}...</p>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mb-4">
              <img 
                src="https://via.placeholder.com/32" 
                alt="Avatar" 
                className="w-8 h-8 rounded-full mr-2"
              />
              <span>By {post.author} • {dayjs(post.createdAt).format('MMM D, YYYY')}</span>
            </div>
            <Link to={`/post/${post._id}`} className="text-blue-500 hover:underline">Read More</Link>
            {user && (
              <div className="mt-4 space-x-2">
                <Link to={`/edit/${post._id}`} className="text-blue-500 hover:underline">Edit</Link>
                <button 
                  onClick={() => deletePost(post._id)} 
                  className="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;