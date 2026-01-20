import cottonImage from '@/assets/collection-cotton.jpg';
import silkImage from '@/assets/collection-silk.jpg';
import madhubaniImage from '@/assets/collection-madhubani.jpg';

const collections = [
  {
    id: 1,
    name: 'Cotton Collection',
    price: '₹1,499',
    image: cottonImage,
  },
  {
    id: 2,
    name: 'Bhagalpuri Silk',
    price: '₹4,999',
    image: silkImage,
  },
  {
    id: 3,
    name: 'Madhubani Art Print',
    price: '₹2,999',
    image: madhubaniImage,
  },
];

const CollectionsSection = () => {
  return (
    <section id="collections" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">
            Shop By Collection
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection) => (
            <div key={collection.id} className="card-product group">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-background/95 text-foreground px-6 py-2.5 font-body text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                    Quick View
                  </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="py-4 text-center">
                <h3 className="font-heading text-lg text-foreground mb-1">
                  {collection.name}
                </h3>
                <p className="font-body text-sm text-muted-foreground">
                  Starting from {collection.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a href="#" className="btn-outline">
            View All Collections
          </a>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
