import { useState } from 'react';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const user = useSelector((state) => state.user.currentUser);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', comments: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });
    setLoading(true);

    try {
      const res = await fetch('http://localhost:9000/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus({ type: 'success', text: 'Message sent successfully! We will be in touch soon.' });
        setFormData({ name: '', email: '', message: '', comments: '' });
      } else {
        setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus({ type: 'error', text: 'An error occurred. Please try again.' });
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 pb-20 md:pb-0">
      <div className="mx-auto max-w-5xl w-full px-6 py-16 md:py-20 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="md:col-span-5 space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
              Concierge &amp; Inquiries
            </span>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-stone-900">
              Get In Touch
            </h1>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              Have a question about an artwork, interested in becoming a verified seller, or need
              assistance with a collection? Send us a note and our team will respond promptly.
            </p>
            <div className="pt-4 border-t border-stone-200 space-y-3 text-sm text-stone-600">
              <p>
                <span className="font-semibold text-stone-900">Curatorial Hours:</span> Mon – Fri,
                9:00 AM – 6:00 PM
              </p>
              <p>
                <span className="font-semibold text-stone-900">Location:</span> Global Online
                Gallery
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="md:col-span-7">
            <form
              className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm space-y-5"
              onSubmit={handleSubmit}
            >
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Subject / Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="comments" className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Additional Notes (Optional)
                </label>
                <input
                  id="comments"
                  name="comments"
                  type="text"
                  value={formData.comments}
                  onChange={handleChange}
                  placeholder="Artwork title, artist name, or order reference"
                  className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              {status.text && (
                <div
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-medium text-stone-50 hover:bg-amber-900 disabled:opacity-60 transition-colors shadow-sm cursor-pointer"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <footer className="border-t border-stone-200 bg-white py-10 mt-auto">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <span className="font-serif-display text-xl font-bold text-stone-900">ArtHive</span>
          <p>&copy; {new Date().getFullYear()} ArtHive. All Rights Reserved.</p>
        </div>
      </footer>

      {user && <ChatButton />}
    </div>
  );
};

export default Contact;
