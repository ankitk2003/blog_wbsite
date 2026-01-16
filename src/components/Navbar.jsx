import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} shadow-md sticky top-0 z-50`}>
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">TechBlog</Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
          <Link to="/blogs" className="hover:text-blue-500 transition">All Blogs</Link>
          <Link to="/create" className="hover:text-blue-500 transition">Create Blog</Link>
          <Link to="/about" className="hover:text-blue-500 transition">About</Link>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;