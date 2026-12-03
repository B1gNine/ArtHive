import { useNavigate } from 'react-router-dom';

const ChooseAccountType = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex flex-col items-center justify-center bg-[#faf8f5] text-stone-900 px-6 py-16 pb-24 md:pb-16">
      <div className="max-w-lg w-full text-center mb-10">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-3">
          Join ArtHive
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-stone-900 mb-3">
          Choose Your Path
        </h1>
        <p className="text-sm sm:text-base text-stone-600">
          Collect original works from independent creators, or apply to showcase your own studio.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-lg">
        <button
          onClick={() => navigate('/sign-up')}
          className="group text-left rounded-2xl border border-stone-200 bg-white p-7 shadow-sm hover:shadow-lg hover:border-stone-400 transition-all cursor-pointer"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
            Collector
          </span>
          <h2 className="font-serif-display text-2xl font-semibold text-stone-900 mt-1 mb-2">
            Sign up as Buyer
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-4">
            Browse curated collections and message artists directly.
          </p>
          <span className="text-sm font-semibold text-stone-900 group-hover:text-amber-900 transition-colors">
            Continue →
          </span>
        </button>

        <button
          onClick={() => navigate('/seller')}
          className="group text-left rounded-2xl border border-stone-900 bg-stone-900 text-stone-50 p-7 shadow-sm hover:bg-amber-950 hover:border-amber-950 transition-all cursor-pointer"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Creator
          </span>
          <h2 className="font-serif-display text-2xl font-semibold text-white mt-1 mb-2">
            Apply as Seller
          </h2>
          <p className="text-sm text-stone-300 leading-relaxed mb-4">
            Upload your portfolio, set pricing, and connect with collectors.
          </p>
          <span className="text-sm font-semibold text-amber-300">
            Apply now →
          </span>
        </button>
      </div>
    </div>
  );
};

export default ChooseAccountType;
