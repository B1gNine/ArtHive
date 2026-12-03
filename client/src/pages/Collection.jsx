import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const CATEGORIES = [
  {
    name: 'Photography',
    description: 'Capturing fleeting moments, light, and untold stories through the lens.',
    image: '/images/photography.jpg',
  },
  {
    name: 'Drawing',
    description: 'Intimate works created with graphite, charcoal, ink, and paper.',
    image: '/images/drawing.jpg',
  },
  {
    name: 'Painting',
    description: 'Expressive brushwork and vibrant pigments on canvas and panel.',
    image: '/images/painting.jpg',
  },
  {
    name: 'Sculpture',
    description: 'Three-dimensional works shaped from stone, metal, clay, and wood.',
    image: '/images/sculpture.jpg',
  },
  {
    name: 'Architecture',
    description: 'The art and science of designing inspiring spaces and structures.',
    image: '/images/architecture.jpg',
  },
  {
    name: 'Printmaking',
    description: 'Hand-pulled editions, etchings, lithographs, and screen prints.',
    image: '/images/printmaking.jpg',
  },
];

const Collection = () => {
  const user = useSelector((state) => state.user.currentUser);
  const [categories] = useState(CATEGORIES);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 pb-20 md:pb-0">
      <section className="mx-auto max-w-6xl w-full px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-3">
            Curated Mediums
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-stone-900 mb-4">
            Explore Our Collections
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Browse original artworks across six foundational disciplines, crafted by independent
            artists and studios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <NavLink
              key={category.name}
              to={`/collections/${category.name.toLowerCase()}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-2">
                    {category.name}
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center text-sm font-semibold text-amber-800 group-hover:text-amber-950 transition-colors">
                  Explore collection
                  <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </NavLink>
          ))}
        </div>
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

export default Collection;
