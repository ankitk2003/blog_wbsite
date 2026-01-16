import React from 'react';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ blog, darkMode }) => {
  const navigate = useNavigate();

  return (
    <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow`}>
      <img src={blog.imageUrl} alt={blog.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <span className="text-sm text-blue-500 font-semibold">{blog.category}</span>
        <h3 className="text-xl font-bold mt-2 mb-2">{blog.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{blog.description}</p>
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span>{blog.author}</span>
          <span>{blog.date}</span>
        </div>
        <button 
          onClick={() => navigate(`/blogs/${blog.id}`)}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default BlogCard;