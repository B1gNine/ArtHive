import { Link } from 'react-router-dom';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const PRIMARY_DISCIPLINES = [
  {
    index: '01',
    title: 'Painting',
    description:
      'Where color meets canvas and dreams meet reality. From the classical elegance of oil paints to the bold immediacy of acrylics, painting remains one of the most celebrated forms of personal and cultural expression.',
  },
  {
    index: '02',
    title: 'Photography',
    description:
      'More than capturing a moment—it is about freezing time, preserving memory, and telling untold stories through the lens. Photography blends art and technology to offer a visual narrative words cannot express.',
  },
  {
    index: '03',
    title: 'Drawing',
    description:
      'The foundation of visual art. From early sketches to modern illustrations, artists bring imagination to life using lines, shades, and textures. Every stroke holds intention, and every image starts with a line.',
  },
];

const CRAFT_DISCIPLINES = [
  {
    index: '04',
    title: 'Sculpture',
    description:
      'Bringing form into the third dimension—shaping stone, metal, clay, or wood into objects of beauty and meaning that invite us to explore emotion through shape, texture, and space from every angle.',
  },
  {
    index: '05',
    title: 'Architecture',
    description:
      'Where art meets function. Great architecture tells a story of culture, innovation, and human progress—from soaring cathedrals to sleek modern homes that shape how we experience the world.',
  },
  {
    index: '06',
    title: 'Printmaking',
    description:
      'Combining creativity with craft through etching, lithography, and screen printing. Artists produce works that maintain a unique, handmade quality while reaching broader audiences without losing their soul.',
  },
];

const Home = () => {
  const user = useSelector((state) => state.user.currentUser);

  return (
    <div className="bg-[#faf8f5] text-stone-900 pb-20 md:pb-0">
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-stone-200/80">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 text-center">
          <span className="inline-block rounded-full border border-stone-300 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-6">
            Curated Fine Art &amp; Marketplace
          </span>
          <h1 className="font-serif-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-stone-900 leading-[1.08] mb-6">
            Where Creativity Finds
            <span className="block italic font-normal text-amber-900">Its True Home</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-stone-600 leading-relaxed mb-10">
            At ArtHive, we celebrate every form of artistic expression. Browse curated collections,
            connect directly with visionary artists, and discover original works that transform your space.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collection"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-stone-900 text-stone-50 text-sm font-medium tracking-wide hover:bg-amber-900 transition-colors shadow-sm"
            >
              Explore Collections
            </Link>
            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-stone-300 bg-white text-stone-800 text-sm font-medium tracking-wide hover:border-stone-900 transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Video 1 */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-xl">
          <video
            src="videos/painting.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-h-[540px] object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-300 font-semibold mb-1">
                Featured Medium
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-white font-semibold">
                The Living Canvas
              </h2>
            </div>
            <Link
              to="/collection"
              className="inline-flex items-center justify-center rounded-full bg-white/95 px-6 py-2.5 text-sm font-medium text-stone-900 hover:bg-white transition-colors shadow-md"
            >
              View Our Collections →
            </Link>
          </div>
        </div>
      </section>

      {/* Disciplines Grid 1 */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-2">
            Explore the World of Art
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
            A Language Beyond Boundaries
          </h2>
          <p className="text-stone-600 leading-relaxed">
            Art captures the human spirit in its rawest and most beautiful form. Discover the diverse
            mediums that give each creator their distinct voice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRIMARY_DISCIPLINES.map((item) => (
            <div
              key={item.index}
              className="rounded-2xl border border-stone-200/90 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="font-serif-display text-3xl font-semibold text-amber-800/70">
                {item.index}
              </span>
              <h3 className="font-serif-display text-2xl font-semibold text-stone-900 mt-3 mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Video 2 */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-xl">
          <video
            src="videos/sculpture.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-h-[540px] object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-300 font-semibold mb-1">
                Tactile &amp; Timeless
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-white font-semibold">
                Form, Space &amp; Craftsmanship
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-full bg-white/95 px-6 py-2.5 text-sm font-medium text-stone-900 hover:bg-white transition-colors shadow-md"
            >
              Why Choose Us →
            </Link>
          </div>
        </div>
      </section>

      {/* Disciplines Grid 2 */}
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRAFT_DISCIPLINES.map((item) => (
            <div
              key={item.index}
              className="rounded-2xl border border-stone-200/90 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="font-serif-display text-3xl font-semibold text-amber-800/70">
                {item.index}
              </span>
              <h3 className="font-serif-display text-2xl font-semibold text-stone-900 mt-3 mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-serif-display text-xl font-bold text-stone-900">ArtHive</span>
            <span>— Curated Arts &amp; Creativity</span>
          </div>
          <p>&copy; {new Date().getFullYear()} ArtHive. All Rights Reserved.</p>
        </div>
      </footer>

      {user && <ChatButton />}
    </div>
  );
};

export default Home;
