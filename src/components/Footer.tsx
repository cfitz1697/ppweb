import { Leaf, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Leaf className="h-8 w-8" />
              <span className="text-2xl font-bold">PowerPlay</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Professional outdoor cleaning and yard care services for the University Heights, OH. 
              We keep your outdoor spaces beautiful and pristine year-round.
            </p>
            <div className="flex flex-col space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>(804) 555-3555</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>powerplayoh@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Greater University Heights, OH</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Power Washing Trash Cans</li>
              <li>Raking & Leaf Cleanup</li>
              <li>General Yard Tasks</li>
              <li>Weekly Service</li>
              <li>Bi-Weekly Service</li>
              <li>One-Time Cleaning</li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-semibold mb-4">Service Areas</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>University Heights, OH</li>
              <li>Henrico County</li>
              <li>Chesterfield County</li>
              <li>Glen Allen</li>
              <li>Short Pump</li>
              <li>Midlothian</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 PowerPlay Outdoor Services. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 text-sm text-primary-foreground/60 mt-4 md:mt-0">
            <span>Licensed & Insured</span>
            <span>•</span>
            <span>Free Estimates</span>
            <span>•</span>
            <span>Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;