import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ChatButton from "./ChatButton";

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
    if (storedUser && storedUser.username && storedUser._id) {
      setUsername(storedUser.username);
      setSellerId(storedUser._id);
      fetchSellerArtworks(storedUser._id);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchSellerArtworks = async (id) => {
    try {
      const response = await axios.get(`http://localhost:9000/api/seller/artworks?sellerId=${id}`);
      if (Array.isArray(response.data)) {
        setArtworks(response.data);
      } else {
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
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 pb-24 md:pb-0">
      {/* Studio Header */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
              Artist Studio
            </span>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mt-1">
              Welcome, {username || "Seller"}
            </h1>
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center justify-center rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-stone-50 hover:bg-amber-900 transition-colors shadow-sm"
          >
            + Upload New Artwork
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl w-full px-6 py-12 flex-grow">
        {message && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
            {message}
          </div>
        )}

        {/* Quick Action Card */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-1">
              Submit New Artwork
            </h2>
            <p className="text-sm text-stone-600">
              Add a new piece to your portfolio by choosing a category, setting your price, and uploading an image.
            </p>
          </div>
          <Link
            to="/upload"
            className="shrink-0 rounded-full border border-stone-300 bg-[#faf8f5] px-5 py-2.5 text-sm font-medium text-stone-800 hover:border-stone-900 transition-colors"
          >
            Go to Upload →
          </Link>
        </div>

        {/* Artworks Grid */}
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900">
            Your Artworks
          </h2>
          <span className="text-sm text-stone-500">{artworks.length} pieces</span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center text-stone-500 text-sm">
            Loading your artworks...
          </div>
        ) : artworks.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-sm">
            <p className="font-serif-display text-2xl font-semibold text-stone-900 mb-2">
              No artworks uploaded yet
            </p>
            <p className="text-sm text-stone-500 mb-6">
              Start building your studio collection by uploading your first piece.
            </p>
            <Link
              to="/upload"
              className="inline-block rounded-full bg-stone-900 px-6 py-2.5 text-sm font-medium text-stone-50 hover:bg-amber-900 transition-colors"
            >
              Upload Your Artwork
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {artworks.map((art) => (
              <div
                key={art._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={`http://localhost:9000${art.image}`}
                    alt={art.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-serif-display text-xl font-semibold text-stone-900 leading-snug">
                        {art.name}
                      </h3>
                      <span className="text-sm font-semibold text-amber-900 shrink-0">
                        {art.currency}
                        {art.price}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-wider text-stone-400 font-medium mb-2">
                      {art.category}
                    </p>
                    <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                      {art.description}
                    </p>
                  </div>

                  <button
                    onClick={() => confirmDelete(art._id)}
                    className="mt-5 w-full rounded-full border border-red-200 bg-red-50/60 py-2 text-xs font-semibold text-red-700 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                  >
                    Delete Artwork
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {artworkToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">
            <h3 className="font-serif-display text-2xl font-semibold text-stone-900 mb-2">
              Delete Artwork?
            </h3>
            <p className="text-sm text-stone-600 mb-6">
              This action cannot be undone. The piece will be permanently removed from your studio.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setArtworkToDelete(null)}
                className="rounded-full border border-stone-300 px-5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="rounded-full bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-stone-200 bg-white py-10 mt-auto">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <span className="font-serif-display text-xl font-bold text-stone-900">ArtHive</span>
          <p>&copy; {new Date().getFullYear()} ArtHive. All Rights Reserved.</p>
        </div>
      </footer>

      <ChatButton />
    </div>
  );
};

export default Dashboard;
