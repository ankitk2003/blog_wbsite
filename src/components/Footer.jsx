import React from 'react';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'} mt-12 py-8`}>
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="mb-4">Connect with me</p>
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-blue-400 transition">Twitter</a>
          <a href="#" className="hover:text-blue-400 transition">LinkedIn</a>
          <a href="#" className="hover:text-blue-400 transition">GitHub</a>
        </div>
        <p className="text-sm text-gray-400">© 2026 TechBlog. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;