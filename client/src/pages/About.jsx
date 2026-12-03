import { Link } from 'react-router-dom';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const PILLARS = [
  {
    title: 'Wide Range of Artworks',
    description:
      'From contemporary to classical, we bring together diverse styles and mediums to suit every taste and space.',
  },
  {
    title: 'Verified Artists & Sellers',
    description:
      'We ensure authenticity by working with reputable independent artists, studios, and galleries.',
  },
  {
    title: 'Direct Connection',
    description:
      'Message creators directly, learn the story behind each piece, and commission or collect with confidence.',
  },
  {
    title: 'Supportive Community',
    description:
      'More than a marketplace, ArtHive is a thriving community that celebrates creativity and artistic expression.',
  },
];

const About = () => {
  const user = useSelector((state) => state.user.currentUser);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 pb-20 md:pb-0">
      <section className="mx-auto max-w-5xl w-full px-6 py-16 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-3">
            Our Story
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-stone-900 mb-4">
            Connecting Artists with Collectors
          </h1>
          <p className="text-stone-600 leading-relaxed">
            Every artwork tells a story. ArtHive bridges the gap between visionary creators and
            passionate collectors, creating a space where creativity thrives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-3">
              A Marketplace for Art Enthusiasts
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-4">
              Whether you are an artist looking to showcase your work or a collector searching for
              the perfect piece, ArtHive makes discovering and acquiring original art seamless and
              rewarding.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              Our curated categories span painting, sculpture, photography, drawing, architecture,
              and printmaking—ensuring every artistic style finds its audience.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mb-3">
              Empowering Independent Creators
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-4">
              We give sellers full control over their listings, pricing, and collector
              conversations—empowering creatives to grow their brand and reach admirers worldwide.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              For collectors, we provide detailed descriptions, high-resolution imagery, and direct
              artist communication so you can collect with confidence.
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="font-serif-display text-3xl font-semibold text-center text-stone-900 mb-10">
            Why Choose ArtHive
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                  0{idx + 1}
                </span>
                <h3 className="font-serif-display text-xl font-semibold text-stone-900 mt-1 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-stone-900 text-stone-50 p-10 text-center">
          <h2 className="font-serif-display text-3xl font-semibold mb-3">
            Discover. Connect. Collect.
          </h2>
          <p className="text-stone-300 max-w-xl mx-auto text-sm leading-relaxed mb-6">
            Join our growing network of artists and collectors redefining how original art is
            discovered and shared.
          </p>
          <Link
            to="/collection"
            className="inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-stone-900 hover:bg-amber-100 transition-colors"
          >
            Browse Collections
          </Link>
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

export default About;
