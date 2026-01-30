import { useCategories } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';
import cottonImage from '@/assets/collection-cotton.jpg';
import silkImage from '@/assets/collection-silk.jpg';
import madhubaniImage from '@/assets/collection-madhubani.jpg';

const CollectionsSection = () => {
  const { data: categories, isLoading } = useCategories();

  // Fallback images based on category name or index
  const fallbackImages = [cottonImage, silkImage, madhubaniImage];

  if (isLoading) {
    return (
      <section id="collections" className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">
              Shop By Collection
            </h2>
            <div className="w-16 h-0.5 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-6 w-3/4 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
          {categories?.map((category, index) => (
            <div key={category.id} className="card-product group">
              <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={category.image_url || fallbackImages[index % 3]}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-background/95 text-foreground px-6 py-2.5 font-body text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                    View Collection
                  </button>
                </div>
              </div>
              
              {/* Category Info */}
              <div className="py-4 text-center">
                <h3 className="font-heading text-lg text-foreground mb-1">
                  {category.name}
                </h3>
                {category.description && (
                  <p className="font-body text-sm text-muted-foreground">
                    {category.description}
                  </p>
                )}
              </div>
            </div>
          ))}
          {(!categories || categories.length === 0) && (
            <div className="col-span-3 text-center py-12 text-muted-foreground">
              No collections available yet.
            </div>
          )}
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
