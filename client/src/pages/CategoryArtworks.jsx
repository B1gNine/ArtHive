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
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 pb-20 md:pb-0">
      <section className="mx-auto max-w-6xl w-full px-6 py-12 md:py-16">
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900 mb-6 transition-colors"
        >
          <FiArrowLeft className="text-base" />
          <span>Back to Collections</span>
        </Link>

        <div className="mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-2">
            Curated Category
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold capitalize text-stone-900">
            {category}
          </h1>
        </div>

        {projectsData.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-14 text-center shadow-sm">
            <p className="font-serif-display text-2xl font-semibold text-stone-900 mb-2">
              No artworks in {category} yet
            </p>
            <p className="text-sm text-stone-500">
              Check back soon or explore another medium in our collections.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {projectsData.map((project, index) => (
              <div
                key={project._id || index}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={`http://localhost:9000${project.image}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={project.name}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="font-serif-display text-xl font-semibold text-stone-900 leading-snug">
                        {project.name}
                      </h3>
                      <span className="text-sm font-semibold text-amber-900 shrink-0">
                        {project.currency}
                        {project.price}
                      </span>
                    </div>
                    <p className="text-xs uppercase tracking-wider text-stone-400 font-medium mb-2">
                      {project.category}
                    </p>
                    <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <Link to={`/chat?sellerId=${project.sellerId}`} className="mt-5 block">
                    <button className="w-full rounded-full bg-stone-900 py-2.5 px-4 text-xs font-medium tracking-wide text-stone-50 hover:bg-amber-900 transition-colors cursor-pointer">
                      Chat with Seller
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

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

export default CategoryArtworks;
