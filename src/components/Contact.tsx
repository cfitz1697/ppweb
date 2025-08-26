import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, Leaf } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      primary: '(804) 555-3555',
      secondary: 'Available 7 days a week'
    },
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'powerplayoh@gmail.com',
      secondary: 'We respond within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Service Area',
      primary: 'University Heights, OH',
      secondary: 'Including Henrico, Chesterfield & more'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      primary: '24/7',
      secondary: '24/7'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-sage-light/20 to-earth-light/30"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">Get Your Free Quote Today</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your outdoor space? Contact us for a personalized quote and let us handle all your yard care needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index} className="bg-card/80 backdrop-blur-sm border-sage/20 hover:shadow-md transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="bg-forest rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary mb-2">{info.title}</h3>
                  <p className="text-foreground font-medium text-sm">{info.primary}</p>
                  <p className="text-muted-foreground text-xs mt-1">{info.secondary}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-sage/20 shadow-xl">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Leaf className="h-10 w-10 text-forest" />
              <span className="text-3xl font-bold text-primary">PowerPlay</span>
              <Leaf className="h-10 w-10 text-forest scale-x-[-1]" />
            </div>
            
            <h3 className="text-3xl font-bold text-primary mb-4">
              Professional Outdoor Cleaning & Yard Care
            </h3>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              From power washing trash cans to complete leaf cleanup, we keep your outdoor space pristine year-round. 
              Licensed, insured, and committed to excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button size="lg" className="bg-forest hover:bg-forest-light text-lg px-8">
                <Phone className="mr-2 h-5 w-5" />
                Call (804) 555-3555
              </Button>
              <div className="text-sm text-muted-foreground">
                Free quotes • Same-day service • 100% satisfaction guaranteed
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-forest rounded-full"></div>
                <span className="text-foreground">Licensed & Insured</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-forest rounded-full"></div>
                <span className="text-foreground">Eco-Friendly Products</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-forest rounded-full"></div>
                <span className="text-foreground">5-Star Customer Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;