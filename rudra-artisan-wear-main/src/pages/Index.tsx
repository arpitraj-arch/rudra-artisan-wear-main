import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TrustBadges from '@/components/TrustBadges';
import CollectionsSection from '@/components/CollectionsSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import ArtisanStory from '@/components/ArtisanStory';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TrustBadges />
        <CollectionsSection />
        <FeaturedProducts />
        <ArtisanStory />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
