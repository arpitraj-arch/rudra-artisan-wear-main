import { Shield, Award, Leaf, Truck } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Authenticity Guaranteed',
    description: 'Every piece certified with artisan details',
  },
  {
    icon: Award,
    title: 'GI Tagged Products',
    description: 'Geographical Indication certified silk',
  },
  {
    icon: Leaf,
    title: 'Natural Dyes',
    description: 'Traditional plant-based colors',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹2000',
  },
];

const TrustBadges = () => {
  return (
    <section className="py-12 bg-secondary/50 border-y border-border">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <feature.icon size={28} className="text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-body text-sm font-medium tracking-wide uppercase text-foreground mb-1">
                {feature.title}
              </h3>
              <p className="font-body text-xs text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
