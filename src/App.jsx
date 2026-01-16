import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BlogDetails from './pages/BlogDetails';
import CreateBlog from './pages/CreateBlog';
import About from './pages/About';
import { getBlogs, saveBlogs } from './utils/LocalStorage.js';
import { initialBlogs } from './data/blogData';
import Blogs from './pages/Blogs.jsx';
const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedBlogs = getBlogs();
    if (savedBlogs && savedBlogs.length > 0) {
      setBlogs(savedBlogs);
    } else {
      saveBlogs(initialBlogs);
      setBlogs(initialBlogs);
    }
  }, []);

  const updateBlogs = (newBlogs) => {
    setBlogs(newBlogs);
    saveBlogs(newBlogs);
  };

  return (
    <Router>
      <div className={darkMode ? 'bg-gray-900 min-h-screen' : 'bg-white min-h-screen'}>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Routes>
          <Route path="/" element={<Home blogs={blogs} darkMode={darkMode} />} />
          <Route path="/blogs" element={<Blogs blogs={blogs} darkMode={darkMode} />} />
          <Route path="/blogs/:id" element={<BlogDetails blogs={blogs} darkMode={darkMode} updateBlogs={updateBlogs} />} />
          <Route path="/create" element={<CreateBlog blogs={blogs} updateBlogs={updateBlogs} darkMode={darkMode} />} />
          <Route path="/edit/:id" element={<CreateBlog blogs={blogs} updateBlogs={updateBlogs} darkMode={darkMode} />} />
          <Route path="/about" element={<About darkMode={darkMode} />} />
        </Routes>
        <Footer darkMode={darkMode} />
      </div>
    </Router>
  );
};

export default App;