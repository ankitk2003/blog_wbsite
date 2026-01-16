import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const CreateBlog = ({ blogs, updateBlogs, darkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Tech',
    imageUrl: '',
    content: ''
  });

  useEffect(() => {
    if (isEditing) {
      const blog = blogs.find(b => b.id === parseInt(id));
      if (blog) {
        setFormData({
          title: blog.title,
          description: blog.description,
          category: blog.category,
          imageUrl: blog.imageUrl,
          content: blog.content
        });
      }
    }
  }, [id, isEditing, blogs]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.content) {
      alert('Please fill all required fields');
      return;
    }

    if (isEditing) {
      const updatedBlogs = blogs.map(blog => 
        blog.id === parseInt(id) 
          ? { ...formData, id: parseInt(id), author: blog.author, date: blog.date }
          : blog
      );
      updateBlogs(updatedBlogs);
    } else {
      const newBlog = {
        ...formData,
        id: Date.now(),
        author: 'John Doe',
        date: new Date().toLocaleDateString()
      };
      updateBlogs([...blogs, newBlog]);
    }

    navigate('/blogs');
  };

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} min-h-screen`}>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">{isEditing ? 'Edit Blog' : 'Create New Blog'}</h1>
        
        <div className="space-y-6">
          <div>
            <label className="block mb-2 font-semibold">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className={`w-full px-4 py-2 border rounded-lg ${
                darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
              }`}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Description *</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className={`w-full px-4 py-2 border rounded-lg ${
                darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
              }`}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className={`w-full px-4 py-2 border rounded-lg ${
                darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
              }`}
            >
              <option value="Tech">Tech</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Education">Education</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Image URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              className={`w-full px-4 py-2 border rounded-lg ${
                darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
              }`}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Content *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({...formData, content: e.target.value})}
              className={`w-full px-4 py-2 border rounded-lg h-64 ${
                darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300'
              }`}
              required
            />
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600 font-semibold transition"
            >
              {isEditing ? 'Update Blog' : 'Publish Blog'}
            </button>
            <button 
              onClick={() => navigate('/blogs')}
              className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;