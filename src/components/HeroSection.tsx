import heroImage from '@/assets/hero-model.jpg';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[85vh] grid grid-cols-1 md:grid-cols-2">
      
      {/* === LEFT SIDE: Text Content === */}
      {/* 'order-2 md:order-1' ensures Text is bottom on mobile, but Left on Desktop */}
      <div className="order-2 md:order-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-16 bg-[#F9F5F0]">
        
        <div className="max-w-xl mx-auto md:mx-0">
          {/* Decorative Top Line */}
          {/* <div className="w-16 h-1 bg-orange-700/60 mb-8 animate-fade-up" /> */}

          {/* Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            The Essence of <br />
            <span className="italic font-light text-primary">Mithila Art</span>
          </h1>

          {/* Description */}
          <p className="font-body text-lg text-gray-700 mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Wrap yourself in stories hand-painted on pure <strong>Bhagalpuri Silk</strong>. 
            RudraTextile brings you authentic unstitched suit pieces that blend ancient Madhubani heritage with contemporary elegance.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a href="#shop" className="px-8 py-3 bg-primary text-white font-medium tracking-wide hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl">
              Shop Collection
            </a>
            <a href="#about" className="px-8 py-3 border border-gray-300 text-gray-900 font-medium hover:bg-white hover:border-gray-400 transition-all">
              View Artisans
            </a>
          </div>

          {/* Trust Indicators (Optional) */}
          <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-3 gap-4 text-center md:text-left animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <p className="font-bold text-2xl text-orange-800">100%</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Cotton & Silk</p>
            </div>
            <div>
              <p className="font-bold text-2xl text-orange-800">50+</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Artisans</p>
            </div>
          </div>
        </div>
      </div>

      {/* === RIGHT SIDE: Image === */}
      {/* 'order-1 md:order-2' ensures Image is Top on mobile, Right on Desktop */}
      <div className="relative order-1 md:order-2 min-h-[50vh] md:min-h-full w-full">
        <img
          src={heroImage}
          alt="Woman wearing Madhubani Silk Suit"
          className="absolute inset-0 w-full h-full object-cover object-top hover:scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Subtle inner shadow for depth */}
        <div className="absolute inset-0 shadow-[inset_5px_0px_20px_rgba(0,0,0,0.1)] pointer-events-none" />
      </div>

    </section>
  );
};

export default HeroSection;