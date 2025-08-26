import { Button } from '@/components/ui/button';
import { Phone, Star, CheckCircle } from 'lucide-react';
import heroImage from '@/assets/hero-yard-care.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/75 to-transparent"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">Trusted by 200+ customers</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
            Professional
            <span className="block text-forest">Yard Care</span>
            <span className="block text-sage">Services</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Keep your outdoor space pristine with our reliable cleaning and maintenance services. 
            From power washing to leaf cleanup, we handle it all so you can enjoy your yard.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button size="lg" className="bg-forest hover:bg-forest-light text-lg px-8">
              <Phone className="mr-2 h-5 w-5" />
              Get Free Quote
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 border-forest text-forest hover:bg-forest hover:text-primary-foreground">
              View Services
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-forest flex-shrink-0" />
              <span className="text-foreground">Licensed & Insured</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-forest flex-shrink-0" />
              <span className="text-foreground">Same-Day Service</span>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-forest flex-shrink-0" />
              <span className="text-foreground">100% Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;