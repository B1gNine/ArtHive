import { useState } from 'react';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.user.currentUser);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', comments: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:9000/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '', comments: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('An error occurred. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 mb-30">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
            Get In Touch
          </h2>
        </div>

        {/* Contact Form */}
        <form className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow-lg" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="name" className="sr-only">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Your Email Address"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="sr-only">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              value={formData.message}
              onChange={handleChange}
              className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
              placeholder="Your Message"
            ></textarea>
          </div>

          {/* Custom Comment Section */}
          <div>
            <label htmlFor="comments" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Comments
            </label>
            <textarea
              id="comments"
              name="comments"
              rows="4"
              value={formData.comments}
              onChange={handleChange}
              className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md text-gray-700 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Leave your comments here..."
            ></textarea>
          </div>

            <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition flex items-center justify-center h-11"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Submitting
            </div>
          ) : (
            "Submit"
          )}
        </button>
        </form>

        {status && <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">{status}</p>}
      </div>
    </div>
      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      {user && <ChatButton />}
    </div>
  );
};

export default Contact;