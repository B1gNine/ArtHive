import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ChatButton from './ChatButton';

const Dashboard = () => {
  const [username, setUsername] = useState("");
  const [sellerId, setSellerId] = useState("");
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [artworkToDelete, setArtworkToDelete] = useState(null);
  const [message, setMessage] = useState("");

  const confirmDelete = (artId) => {
    setArtworkToDelete(artId);
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    // console.log(JSON.parse(localStorage.getItem("user")));
    
    if (storedUser && storedUser.username && storedUser._id) {
      setUsername(storedUser.username);
      setSellerId(storedUser._id);
      fetchSellerArtworks(storedUser._id);
    }
  }, []);

  const fetchSellerArtworks = async (sellerId) => {
    try {
      const response = await axios.get(`http://localhost:9000/api/seller/artworks?sellerId=${sellerId}`);
  
      if (Array.isArray(response.data)) {
        setArtworks(response.data);
      } else {
        console.warn("Expected an array but got:", response.data);
        setArtworks([]); 
      }
    } catch (error) {
      console.error("Error fetching artworks:", error);
      setArtworks([]); 
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!artworkToDelete) return;
  
    try {
      await axios.delete(`http://localhost:9000/api/seller/artworks/${artworkToDelete}`);
      setArtworks((prev) => prev.filter((art) => art._id !== artworkToDelete));
      setMessage("Artwork deleted successfully.");
    } catch (error) {
      console.error("Error deleting artwork:", error);
      setMessage("Failed to delete artwork.");
    } finally {
      setArtworkToDelete(null);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 md:top-16 bg-gray-600 text-white p-4 z-40">
        <h2 className="text-2xl">Welcome, {username ? username : "Seller"}!</h2>
      </header>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <h3 className="text-xl font-semibold mb-4">Manage Your Artworks</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h4 className="text-lg font-semibold">Submit New Artwork</h4>
              <p>Upload new artwork to the platform by choosing a category and adding details.</p>
              <Link to="/upload" className="text-blue-500 hover:underline mt-4 inline-block">
                Upload Your Artwork
              </Link>
            </div>
          </div>

          <h3 className="text-xl font-semibold mt-8">Your Artworks</h3>

          {loading ? (
            <p className="mt-4">Loading your artworks...</p>
          ) : artworks.length === 0 ? (
            <p className="mt-4">No artworks uploaded yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
              {artworks.map((art) => (
                <div key={art._id} className="bg-white shadow-md p-4 rounded-lg">
                  <img 
                    src={`http://localhost:9000${art.image}`} 
                    alt={art.name}
                    className="w-64 h-64 object-cover rounded-lg"
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{art.name}</h3>
                    <p className="text-gray-600">{art.description}</p>
                    <p className="text-gray-600 font-semibold">{art.category}</p>
                    <p className="text-gray-600 font-bold">{art.currency}{art.price}</p>
                    {artworkToDelete === art._id ? (
                      <div className="mt-3">
                        <p className="text-sm text-red-700 mb-2">Are you sure you want to delete this artwork?</p>
                        <button
                          onClick={handleDelete}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 mr-2"
                        >
                          Yes, Delete
                        </button>
                        <button
                          onClick={() => setArtworkToDelete(null)}
                          className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-400"
                        >
                          Cancel
                        </button>
                      </div>
                        ) : (
                      <button
                        onClick={() => confirmDelete(art._id)}
                        className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      <ChatButton />
    </div>
  );
};

export default Dashboard;
