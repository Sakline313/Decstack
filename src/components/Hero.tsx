import bannerStack from '../assets/banner-stack.png';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-gray-900 leading-[1.15]">
              Build Your Ideal <br />
              <span className="brand-gradient-text">Development Stack</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
              Explore frontend, backend, database, and tooling options, compare
              them side by side, and put together the stack that fits your next
              project.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#technologies"
                className="brand-gradient-bg text-white font-medium text-sm px-6 py-3 rounded-lg shadow-md hover:opacity-95 transition"
              >
                Explore Technologies
              </a>
              <a
                href="#about"
                className="bg-white text-gray-700 font-medium text-sm px-6 py-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Isometric Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <img
                src={bannerStack}
                alt="3D Isometric Development Stack"
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;