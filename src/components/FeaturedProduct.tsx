import { Star, Shield, Truck, Sparkles } from 'lucide-react';
import silkImage from '@/assets/collection-silk.jpg';

const FeaturedProduct = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Product Image */}
          <div className="relative group">
            <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-elegant">
              <img
                src={silkImage}
                alt="Madhubani Hand-Painted Bhagalpuri Silk Suit"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Zoom hint */}
            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-sm">
              <span className="font-body text-xs text-muted-foreground">Hover to zoom</span>
            </div>
            {/* Badge */}
            <div className="absolute top-4 left-4 bg-primary px-3 py-1.5 rounded-sm">
              <span className="font-body text-xs text-primary-foreground font-medium tracking-wide">BESTSELLER</span>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-2 block">
              Featured Piece
            </span>
            
            <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
              Madhubani Hand-Painted <br />
              <span className="italic">Bhagalpuri Silk Suit</span>
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <span className="font-body text-sm text-muted-foreground">(48 reviews)</span>
            </div>

            <p className="font-body text-foreground/80 leading-relaxed mb-6">
              A masterpiece of heritage craftsmanship — this unstitched suit piece features 
              authentic Madhubani art hand-painted by skilled artisans from Mithila. The 
              luxurious Bhagalpuri silk drapes elegantly, showcasing intricate motifs of 
              peacocks, lotus flowers, and sacred geometry passed down through generations.
            </p>

            <p className="font-body text-foreground/80 leading-relaxed mb-6">
              Each piece is unique, carrying the distinct touch of the artisan who created it. 
              The natural silk has a subtle sheen that catches light beautifully, while the 
              hand-painted designs use natural dyes for lasting color and authenticity.
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="font-heading text-3xl text-foreground">₹4,999</span>
              <span className="font-body text-sm text-muted-foreground ml-2 line-through">₹6,499</span>
              <span className="font-body text-sm text-primary ml-2 font-medium">23% off</span>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 text-foreground">
                <Shield size={20} className="text-primary" />
                <span className="font-body text-sm">Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <Truck size={20} className="text-primary" />
                <span className="font-body text-sm">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <Sparkles size={20} className="text-primary" />
                <span className="font-body text-sm">Hand-Painted</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <span className="w-5 h-5 flex items-center justify-center text-primary font-bold text-xs">GI</span>
                <span className="font-body text-sm">GI Tagged Silk</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-heritage flex-1">
                Add to Cart
              </button>
              <button className="btn-outline-heritage flex-1">
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
