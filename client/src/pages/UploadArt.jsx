import { useState } from 'react';
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";
import axios from 'axios'

const UploadArt = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [alertMessage, setAlertMessage] = useState("");
  const [currency, setCurrency] = useState('$');
  const [loading, setLoading] = useState(false);
  
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const sellerId = storedUser ? storedUser._id : null;

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("currency", currency);
    formData.append("price", price);
    formData.append("image", image);
    formData.append("sellerId", sellerId);
  
    try {
      await axios.post("http://localhost:9000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      toast.success("Artwork uploaded successfully!");
      setName("");
      setDescription("");
      setCategory("");
      setPrice("");
      setImage(null);
  
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      console.error("Error Uploading Artwork:", error);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl text-center font-bold mb-8 mt-9">Upload Artwork</h2>
      <form onSubmit={handleSubmit} className='space-y-4'>
      <label className="block text-sm font-medium">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
          required
        />
        <label className="block text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
          required
        />
        <label className="block text-sm font-medium">Artistic Field</label>
        <select name="artisticField" value={category} onChange={(e) => setCategory(e.target.value)} required className=' p-2 border border-gray-300 rounded-md'>
            <option value="">Select</option>
            <option value="Photography">Photography</option>
            <option value="Drawing">Drawing</option>
            <option value="Painting">Painting</option>
            <option value="Sculpture">Sculpture</option>
            <option value="Architecture">Architecture</option>
            <option value="Printmaking">Printmaking</option>
        </select>
        <label className="block text-sm font-medium">Currency</label>
           <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="p-2 border border-gray-300 rounded-md"
                  required
                >
                  <option value="$">$ (USD)</option>
           </select>
        <label className="block text-sm font-medium">Price</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="p-2 border border-gray-300 rounded-md"
          required
        />
        <label className="block text-sm font-medium">Upload your Art</label>
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="p-2 border border-gray-300 rounded-md"
          required
        />
        <button
          type="upload art"
          className="bg-blue-600 text-white p-2 rounded"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Uploading
            </div>
          ) : (
            "Upload Artwork"
          )}
        </button>
      </form>
      {alertMessage && (
        <div className="absolute top-4 bg-green-500 text-white py-2 px-4 rounded shadow">
          {alertMessage}
        </div>
      )}
    </div>
  );
};

export default UploadArt;