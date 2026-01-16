import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2 } from 'lucide-react';

const BlogDetails = ({ blogs, darkMode, updateBlogs }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Blog not found</p>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      const updatedBlogs = blogs.filter(b => b.id !== blog.id);
      updateBlogs(updatedBlogs);
      navigate('/blogs');
    }
  };

  const relatedBlogs = blogs.filter(b => b.category === blog.category && b.id !== blog.id).slice(0, 2);

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} min-h-screen`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <button 
          onClick={() => navigate('/blogs')} 
          className="flex items-center gap-2 text-blue-500 mb-6 hover:underline"
        >
          <ArrowLeft size={20} />
          Back to Blogs
        </button>
        
        <img src={blog.imageUrl} alt={blog.title} className="w-full h-96 object-cover rounded-lg mb-6" />
        
        <div className="flex gap-4 mb-4">
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">{blog.category}</span>
          <span className="text-gray-500">{blog.date}</span>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">By {blog.author}</p>
        
        <div className="prose dark:prose-invert max-w-none mb-8">
          <p className="text-lg leading-relaxed">{blog.content}</p>
        </div>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => navigate(`/edit/${blog.id}`)}
            className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            <Edit2 size={18} />
            Edit
          </button>
          <button 
            onClick={handleDelete}
            className="flex items-center gap-2 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
          >
            <Trash2 size={18} />
            Delete
          </button>
        </div>

        {relatedBlogs.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Blogs</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedBlogs.map(relatedBlog => (
                <div 
                  key={relatedBlog.id} 
                  className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden cursor-pointer`}
                  onClick={() => navigate(`/blogs/${relatedBlog.id}`)}
                >
                  <img src={relatedBlog.imageUrl} alt={relatedBlog.title} className="w-full h-32 object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold mb-2">{relatedBlog.title}</h3>
                    <p className="text-blue-500 hover:underline text-sm">Read More →</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;