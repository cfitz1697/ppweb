import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Leaf, Wrench, Droplet } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Droplet,
      title: 'Power Washing Trash Cans',
      description: 'Deep cleaning and sanitizing of your outdoor trash receptacles. We remove odors, stains, and buildup for a fresh, clean appearance.',
      features: ['Eco-friendly detergents', 'Odor elimination', 'Sanitization included']
    },
    {
      icon: Leaf,
      title: 'Raking & Leaf Cleanup',
      description: 'Complete leaf removal and yard cleanup services. We rake, collect, and properly dispose of all fallen leaves and debris.',
      features: ['Full yard coverage', 'Debris removal', 'Seasonal scheduling']
    },
    {
      icon: Wrench,
      title: 'General Yard Tasks',
      description: 'Comprehensive outdoor maintenance including weeding, trimming, and general property upkeep to keep your space looking its best.',
      features: ['Custom task lists', 'Regular maintenance', 'Flexible scheduling']
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional outdoor cleaning and maintenance services designed to keep your property beautiful year-round.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="bg-card hover:shadow-lg transition-all duration-300 border-sage/20">
                <CardContent className="p-8">
                  <div className="bg-sage-light rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-forest" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-primary mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-foreground">
                        <div className="w-2 h-2 bg-forest rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;