import React from 'react';

const About = ({ darkMode }) => {
  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} min-h-screen`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="w-32 h-32 bg-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
            JD
          </div>
          <h1 className="text-4xl font-bold mb-4">About Me</h1>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg p-8 mb-8`}>
          <h2 className="text-2xl font-bold mb-4">Hello, I'm Shanu Priya</h2>
          <p className="text-lg leading-relaxed mb-4">
            I'm a passionate blogger and tech enthusiast with a love for sharing knowledge. 
            Through this blog, I aim to provide valuable insights on technology, lifestyle tips, 
            and educational content.
          </p>
          <p className="text-lg leading-relaxed">
            My mission is to create content that inspires, educates, and helps readers grow 
            both personally and professionally.
          </p>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg p-8 mb-8`}>
          <h2 className="text-2xl font-bold mb-4">Skills & Interests</h2>
          <div className="flex flex-wrap gap-3">
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">Web Development</span>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">React</span>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">JavaScript</span>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">Content Writing</span>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">Education</span>
            <span className="bg-blue-500 text-white px-4 py-2 rounded-full">Technology</span>
          </div>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-50'} rounded-lg p-8`}>
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-4">Feel free to connect with me on social media or drop me an email!</p>
          <div className="space-y-2">
            <p>📧 Email: shanupriya@gmail.com</p>
            <p>🐦 Twitter: @shanupriya</p>
            <p>💼 LinkedIn: linkedin.com/in/shanupriya</p>
            <p>💻 GitHub: github.com/shanupriya</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;