import { useState, useMemo } from 'react';
import { Star, SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useProducts, useCategories } from '@/hooks/useProducts';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import silkImage from '@/assets/collection-silk.jpg';
import cottonImage from '@/assets/collection-cotton.jpg';
import madhubaniImage from '@/assets/collection-madhubani.jpg';

const FABRIC_TYPES = ['Cotton', 'Silk', 'Tussar', 'Linen', 'Khadi'];
const STYLES = ['Traditional', 'Contemporary', 'Fusion', 'Bridal', 'Casual'];
const COLORS = ['Red', 'Blue', 'Green', 'Yellow', 'Black', 'White', 'Multicolor'];

const Shop = () => {
  const { data: products, isLoading } = useProducts();
  const { data: categories } = useCategories();
  
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [sortBy, setSortBy] = useState<string>('newest');

  const fallbackImages = [silkImage, cottonImage, madhubaniImage, silkImage];

  const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`;

  // Toggle filter selection
  const toggleFilter = (value: string, selected: string[], setSelected: (v: string[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    let filtered = products.filter(product => {
      // Category filter
      if (selectedCategories.length > 0 && product.category_id && !selectedCategories.includes(product.category_id)) {
        return false;
      }
      
      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }
      
      // Fabric filter
      if (selectedFabrics.length > 0 && product.fabric_type && !selectedFabrics.includes(product.fabric_type)) {
        return false;
      }
      
      // Style filter
      if (selectedStyles.length > 0 && product.style && !selectedStyles.includes(product.style)) {
        return false;
      }
      
      // Color filter
      if (selectedColors.length > 0 && product.color && !selectedColors.includes(product.color)) {
        return false;
      }
      
      return true;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    return filtered;
  }, [products, selectedCategories, selectedFabrics, selectedStyles, selectedColors, priceRange, sortBy]);

  const activeFilterCount = selectedCategories.length + selectedFabrics.length + selectedStyles.length + selectedColors.length;

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedFabrics([]);
    setSelectedStyles([]);
    setSelectedColors([]);
    setPriceRange([0, 50000]);
  };

  const FilterSection = ({ title, items, selected, onToggle }: { 
    title: string; 
    items: { id: string; name: string }[]; 
    selected: string[]; 
    onToggle: (id: string) => void;
  }) => (
    <div className="mb-6">
      <h4 className="font-body text-sm font-medium uppercase tracking-wider text-foreground mb-3">{title}</h4>
      <div className="space-y-2">
        {items.map(item => (
          <label key={item.id} className="flex items-center gap-2 cursor-pointer">
            <Checkbox 
              checked={selected.includes(item.id)} 
              onCheckedChange={() => onToggle(item.id)}
            />
            <span className="font-body text-sm text-foreground/80">{item.name}</span>
          </label>
        ))}
      </div>
    </div>
  );

  const FiltersContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      {categories && categories.length > 0 && (
        <FilterSection
          title="Category"
          items={categories.map(c => ({ id: c.id, name: c.name }))}
          selected={selectedCategories}
          onToggle={(id) => toggleFilter(id, selectedCategories, setSelectedCategories)}
        />
      )}

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-body text-sm font-medium uppercase tracking-wider text-foreground mb-3">Price Range</h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            min={0}
            max={50000}
            step={500}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      {/* Fabric Type */}
      <FilterSection
        title="Fabric"
        items={FABRIC_TYPES.map(f => ({ id: f, name: f }))}
        selected={selectedFabrics}
        onToggle={(id) => toggleFilter(id, selectedFabrics, setSelectedFabrics)}
      />

      {/* Style */}
      <FilterSection
        title="Style"
        items={STYLES.map(s => ({ id: s, name: s }))}
        selected={selectedStyles}
        onToggle={(id) => toggleFilter(id, selectedStyles, setSelectedStyles)}
      />

      {/* Color */}
      <FilterSection
        title="Color"
        items={COLORS.map(c => ({ id: c, name: c }))}
        selected={selectedColors}
        onToggle={(id) => toggleFilter(id, selectedColors, setSelectedColors)}
      />

      {activeFilterCount > 0 && (
        <Button variant="outline" onClick={clearAllFilters} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-8">
        <div className="container-custom">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl md:text-4xl text-foreground mb-3">Shop All Products</h1>
            <div className="w-16 h-0.5 bg-primary mx-auto" />
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-28 bg-background p-4 rounded-lg border border-border">
                <h3 className="font-heading text-lg mb-4">Filters</h3>
                <FiltersContent />
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden flex items-center gap-2">
                        <SlidersHorizontal size={16} />
                        Filters
                        {activeFilterCount > 0 && (
                          <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                            {activeFilterCount}
                          </span>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80 bg-background">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6 overflow-y-auto max-h-[calc(100vh-100px)]">
                        <FiltersContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <span className="text-sm text-muted-foreground">
                    {filteredProducts.length} products
                  </span>
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>

              {/* Active Filters */}
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedCategories.map(id => {
                    const cat = categories?.find(c => c.id === id);
                    return cat ? (
                      <span key={id} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded text-sm">
                        {cat.name}
                        <button onClick={() => toggleFilter(id, selectedCategories, setSelectedCategories)}>
                          <X size={14} />
                        </button>
                      </span>
                    ) : null;
                  })}
                  {selectedFabrics.map(f => (
                    <span key={f} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded text-sm">
                      {f}
                      <button onClick={() => toggleFilter(f, selectedFabrics, setSelectedFabrics)}>
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  {selectedStyles.map(s => (
                    <span key={s} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded text-sm">
                      {s}
                      <button onClick={() => toggleFilter(s, selectedStyles, setSelectedStyles)}>
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  {selectedColors.map(c => (
                    <span key={c} className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded text-sm">
                      {c}
                      <button onClick={() => toggleFilter(c, selectedColors, setSelectedColors)}>
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Products Grid */}
              {isLoading ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="aspect-[3/4] w-full" />
                      <Skeleton className="h-4 w-3/4 mx-auto" />
                      <Skeleton className="h-4 w-1/2 mx-auto" />
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  {filteredProducts.map((product, index) => (
                    <div key={product.id} className="card-product group">
                      <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                        <img
                          src={product.image_url || fallbackImages[index % 4]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        
                        {product.badge && (
                          <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-2.5 py-1 font-body text-[10px] tracking-wider uppercase">
                            {product.badge}
                          </span>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <button className="w-full bg-background text-foreground py-2.5 font-body text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                      
                      <div className="py-4 text-center">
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
                </div>
              ) : (
                <div className="text-center py-16 text-muted-foreground">
                  <p className="text-lg mb-2">No products found</p>
                  <p className="text-sm">Try adjusting your filters or check back later.</p>
                  {activeFilterCount > 0 && (
                    <Button variant="outline" onClick={clearAllFilters} className="mt-4">
                      Clear All Filters
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
