import artisanImage from '@/assets/artisan-work.jpg';

const ArtisanStory = () => {
  return (
    <section id="story" className="section-padding bg-background overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={artisanImage}
                alt="Artisan painting Madhubani art"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">
              About RUDRA
            </h2>
            <div className="w-16 h-0.5 bg-primary mb-8" />

            <p className="font-body text-foreground/80 leading-relaxed mb-6">
              RudraTextile was born from a deep reverence for India&apos;s textile heritage. 
              We partner directly with artisan communities in Bihar and Jharkhand, 
              ensuring their ancient art forms not only survive but thrive in the modern world.
            </p>

            <p className="font-body text-foreground/80 leading-relaxed mb-8">
              Every piece in our collection is created by skilled craftspeople who 
              have inherited their knowledge through generations. From the intricate 
              Madhubani paintings of Mithila to the lustrous Bhagalpuri silk — each 
              fabric tells a story of dedication, skill, and cultural pride.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <span className="font-heading text-3xl text-primary block">50+</span>
                <span className="font-body text-xs tracking-wider uppercase text-muted-foreground">Artisans</span>
              </div>
              <div className="text-center">
                <span className="font-heading text-3xl text-primary block">100%</span>
                <span className="font-body text-xs tracking-wider uppercase text-muted-foreground">Handmade</span>
              </div>
              <div className="text-center">
                <span className="font-heading text-3xl text-primary block">3000+</span>
                <span className="font-body text-xs tracking-wider uppercase text-muted-foreground">Happy Customers</span>
              </div>
            </div>

            <div className="mt-10">
              <a href="#" className="btn-primary">
                Read Our Story
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtisanStory;
