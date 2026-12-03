import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';

const UploadArt = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [currency, setCurrency] = useState('$');
  const [loading, setLoading] = useState(false);

  const storedUser = JSON.parse(localStorage.getItem('user'));
  const sellerId = storedUser ? storedUser._id : null;
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('currency', currency);
    formData.append('price', price);
    formData.append('image', image);
    formData.append('sellerId', sellerId);

    try {
      await axios.post('http://localhost:9000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Artwork uploaded successfully!');
      setName('');
      setDescription('');
      setCategory('');
      setPrice('');
      setImage(null);

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Error Uploading Artwork:', error);
      toast.error('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 py-12 px-4 pb-24 md:pb-12">
      <div className="mx-auto max-w-xl">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 mb-6 transition-colors"
        >
          <FiArrowLeft className="text-base" />
          <span>Back to Studio</span>
        </Link>

        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Studio Submission
          </span>
          <h1 className="font-serif-display text-4xl font-semibold text-stone-900 mt-1">
            Upload Artwork
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm space-y-5"
        >
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
              Artwork Title
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Golden Hour over the Seine"
              className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
              Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the medium, dimensions, and inspiration..."
              className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Artistic Field
              </label>
              <select
                name="artisticField"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-3 py-3 text-sm text-stone-900 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
              >
                <option value="">Select</option>
                <option value="Photography">Photography</option>
                <option value="Drawing">Drawing</option>
                <option value="Painting">Painting</option>
                <option value="Sculpture">Sculpture</option>
                <option value="Architecture">Architecture</option>
                <option value="Printmaking">Printmaking</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-3 py-3 text-sm text-stone-900 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                required
              >
                <option value="$">$ (USD)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Price
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="450"
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
              Artwork Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full rounded-xl border border-dashed border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-stone-900 file:px-4 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-amber-900 cursor-pointer"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-medium text-stone-50 hover:bg-amber-900 disabled:opacity-60 transition-colors shadow-sm cursor-pointer"
          >
            {loading ? 'Uploading...' : 'Publish Artwork'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadArt;
