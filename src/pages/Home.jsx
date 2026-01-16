import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ blogs, darkMode }) => {
  const navigate = useNavigate();

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} min-h-screen`}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Welcome to TechBlog</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Sharing knowledge about technology, lifestyle, and education
          </p>
        </div>
        
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-blue-50'} rounded-lg p-12 mb-16 text-center`}>
          <h2 className="text-3xl font-bold mb-4">Hi, I'm Shanu Priya</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A passionate blogger sharing insights on tech, lifestyle, and education
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-8">Latest Blogs</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map(blog => (
            <div 
              key={blog.id} 
              className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition`}
            >
              <img src={blog.imageUrl} alt={blog.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <span className="text-sm text-blue-500 font-semibold">{blog.category}</span>
                <h3 className="text-xl font-bold mt-2 mb-2">{blog.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{blog.description}</p>
                <button 
                  onClick={() => navigate(`/blogs/${blog.id}`)}
                  className="text-blue-500 hover:underline"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;