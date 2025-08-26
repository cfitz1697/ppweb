import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Leaf } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-sage/20 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-forest" />
            <span className="text-2xl font-bold text-primary">PowerPlay</span>
            <span className="text-sm text-muted-foreground hidden sm:block">Outdoor Services</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-forest transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
            <Button variant="default" size="sm" className="bg-forest hover:bg-forest-light">
              <Phone className="h-4 w-4 mr-2" />
              (804) 555-3555
            </Button>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-foreground hover:text-forest transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button variant="default" className="w-full mt-4 bg-forest hover:bg-forest-light">
              <Phone className="h-4 w-4 mr-2" />
              (804) 555-3555
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;