import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const Collection = () => {
  const user = useSelector((state) => state.user.currentUser);
  const [categories, setCategories] = useState([
    { 
      name: 'Photography', 
      description: 'Capturing moments through the lens.', 
      image: '/images/photography.jpg' 
    },
    { 
      name: 'Drawing', 
      description: 'Art created with pencil and paper.', 
      image: '/images/drawing.jpg' 
    },
    { 
      name: 'Painting', 
      description: 'Vibrant colors on canvas.', 
      image: '/images/painting.jpg' 
    },
    { 
      name: 'Sculpture', 
      description: 'Three-dimensional art form that involves shaping materials into objects.', 
      image: '/images/sculpture.jpg' 
    },
    { 
      name: 'Architecture', 
      description: 'The art and science of designing and building structures, as distinguished from the skills associated with construction.', 
      image: '/images/architecture.jpg' 
    },
    { 
      name: 'Printmaking', 
      description: 'An art form that involves transferring an image from a template onto a surface, usually paper or fabric.', 
      image: '/images/printmaking.jpg' 
    }
  ]);
  
  const [projectsData, setProjectsData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchArtworksByCategory = async (category) => {
    try {
      const response = await axios.get(`http://localhost:9000/api/artworks/category/${category}`);
      setProjectsData(response.data);
      setSelectedCategory(category);
    } catch (error) {
      console.error('Error fetching artwork data:', error);
    }
  };

  const handleCategoryClick = (category) => {
    fetchArtworksByCategory(category);
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center font-bold mb-8">Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {categories.map((category, index) => (
              <div key={index} className="group relative cursor-pointer">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <img 
                    src= {category.image} 
                    className= "w-full h-48 object-cover" 
                  />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                    <p className="text-gray-600">{category.description}</p>
                    <NavLink 
                      to={`/collections/${category.name.toLowerCase()}`} 
                      className="text-blue-500 hover:underline mt-4 inline-block"
                    >
                      Explore more
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {projectsData.length > 0 && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl text-center font-bold mb-8">Artworks in {projectsData[0]?.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projectsData.map((project, index) => (
                <div key={index} className="group relative">
                  <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <img 
                      src={project.image} 
                      alt={`Project ${index + 1}`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                      <p className="text-gray-600">{project.description}</p>
                      <NavLink 
                        to={`/artwork/${project._id}`} 
                        className="text-blue-500 hover:underline mt-4 inline-block"
                      >
                        View Project
                      </NavLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      {user && <ChatButton />}
    </div>
  );
};

export default Collection;