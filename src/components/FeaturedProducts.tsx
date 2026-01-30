import { Star } from 'lucide-react';
import { useFeaturedProducts, useProducts } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';
import silkImage from '@/assets/collection-silk.jpg';
import cottonImage from '@/assets/collection-cotton.jpg';
import madhubaniImage from '@/assets/collection-madhubani.jpg';

const FeaturedProducts = () => {
  const { data: featuredProducts, isLoading: loadingFeatured } = useFeaturedProducts();
  const { data: allProducts, isLoading: loadingAll } = useProducts();
  
  const isLoading = loadingFeatured || loadingAll;
  
  // Show featured products, or if none, show first 4 products
  const products = (featuredProducts && featuredProducts.length > 0) 
    ? featuredProducts 
    : allProducts?.slice(0, 4) || [];

  const fallbackImages = [silkImage, cottonImage, madhubaniImage, silkImage];

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  if (isLoading) {
    return (
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">
              New Arrivals
            </h2>
            <div className="w-16 h-0.5 bg-primary mx-auto" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
                <Skeleton className="h-4 w-1/2 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-3">
            New Arrivals
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto" />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product, index) => (
            <div key={product.id} className="card-product group">
              <div className="relative aspect-[3/4] overflow-hidden bg-background">
                <img
                  src={product.image_url || fallbackImages[index % 4]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Badge */}
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-2.5 py-1 font-body text-[10px] tracking-wider uppercase">
                    {product.badge}
                  </span>
                )}

                {/* Quick Actions */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-background text-foreground py-2.5 font-body text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="py-4 text-center">
                {/* Rating */}
                <div className="flex justify-center gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-accent text-accent" />
                  ))}
                </div>
                
                <h3 className="font-body text-sm text-foreground mb-2 line-clamp-2 px-2">
                  {product.name}
                </h3>
                
                <div className="flex items-center justify-center gap-2">
                  <span className="font-body text-sm font-medium text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.original_price && (
                    <span className="font-body text-xs text-muted-foreground line-through">
                      {formatPrice(product.original_price)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <div className="col-span-4 text-center py-12 text-muted-foreground">
              No products yet. Add products in the admin panel!
            </div>
          )}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <a href="#" className="btn-outline">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
