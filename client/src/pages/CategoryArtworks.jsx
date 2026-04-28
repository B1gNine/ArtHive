import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';
import { FiArrowLeft } from 'react-icons/fi';

const CategoryArtworks = () => {
  const user = useSelector((state) => state.user.currentUser);
  const { category } = useParams();
  const [projectsData, setProjectsData] = useState([]);

  useEffect(() => {
    const fetchArtworks = async () => {
      try {
        const response = await axios.get(`http://localhost:9000/api/artworks/category/${category}`);
        setProjectsData(response.data);
      } catch (error) {
        console.error('Error fetching artworks:', error);
      }
    };

    fetchArtworks();
  }, [category]);

  return (
    <div className="min-h-screen flex flex-col">
      <section className="py-12">
        <div className="container mx-auto px-4">
        <Link
          to="/collection"
          className="inline-flex items-center text-blue-600 font-semibold text-2xl mb-4"
        >
          <FiArrowLeft className="rounded hover:bg-gray-100 transition" />
        </Link>
          <h2 className="text-3xl text-center font-bold mb-8">Artworks in {category}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-4">
              {projectsData.length === 0 ? (
                <p className="text-center text-gray-600 col-span-full text-xl">
                  No artwork in {category}
                </p>
              ) : (
                projectsData.map((project, index) => (
                  <div key={index} className="group relative">
                    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                      <img 
                        src={`http://localhost:9000${project.image}`} 
                        className="w-62 h-62 object-cover rounded-lg"
                        alt={project.name}
                      />
                      <div className="p-4">
                        <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                        <p className="text-gray-600">{project.description}</p>
                        <p className="text-gray-600 font-semibold">{project.category}</p>
                        <p className="text-gray-600 font-bold">{project.currency}{project.price}</p>
                        <Link to={`/chat?sellerId=${project.sellerId}`}>
                          <button className="bg-blue-900 text-white px-4 py-1 rounded mt-3 hover:bg-blue-800 transition">
                            Chat with Seller
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      {user && <ChatButton />}
    </div>
  );
};

export default CategoryArtworks;
