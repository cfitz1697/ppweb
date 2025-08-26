import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Phone } from 'lucide-react';

const Tier = ({
  name, price, period, badge, features, buttonText
}: {
  name: string;
  price: string;
  period: string;
  badge?: string | null;
  features: string[];
  buttonText: string;
}) => (
  <Card className="relative border-2 border-sage-light/40 shadow-md hover:shadow-lg transition-all duration-300">
    {badge && (
      <Badge className="absolute -top-3 right-4 bg-forest text-white shadow">
        {badge}
      </Badge>
    )}
    <CardHeader className="text-center pb-2">
      <CardTitle className="text-2xl text-primary">{name}</CardTitle>
    </CardHeader>
    <CardContent className="text-center">
      <div className="text-4xl font-bold text-primary mb-2">{price}</div>
      <div className="text-muted-foreground mb-6">{period}</div>
      <ul className="space-y-3 text-left mb-6">
        {features.map((f, i) => (
          <li key={i} className="flex items-start">
            <CheckCircle className="w-5 h-5 text-forest mr-2 mt-0.5" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <Button className="w-full">
        <Phone className="w-4 h-4 mr-2" />{buttonText}
      </Button>
    </CardContent>
  </Card>
);

const Pricing = () => {
  // Trash Can Powerwashing
  const trashCanTiers = [
    {
      name: 'One-Time Service',
      price: '$20',
      period: 'per visit',
      badge: null,
      features: [
        'Power wash 1-2 trash cans',
        'Eco-friendly detergents',
        'Same-day scheduling (when available)',
        'No commitment required'
      ],
      buttonText: 'Book One-Time'
    },
    {
      name: 'Weekly Service',
      price: '$10',
      period: 'per visit',
      badge: 'Most Popular',
      features: [
        'Weekly scheduled visits',
        'Priority booking',
        'Consistent odor & pest control',
        'Hassle-free maintenance'
      ],
      buttonText: 'Start Weekly'
    },
    {
      name: 'Bi-Weekly Service',
      price: '$15',
      period: 'per visit',
      badge: 'Great Value',
      features: [
        'Every other week service',
        'Flexible rescheduling',
        'Odor control & sanitation',
        'Great for routine upkeep'
      ],
      buttonText: 'Choose Bi-Weekly'
    }
  ] as const;

  // Leaf Removal (duplicate layout & pricing per request)
  const leafRemovalTiers = [
    {
      name: 'One-Time Service',
      price: '$20',
      period: 'per visit',
      badge: null,
      features: [
        'Front/backyard leaf removal',
        'Bagging & curbside placement',
        'Same-day scheduling (when available)',
        'No commitment required'
      ],
      buttonText: 'Book One-Time'
    },
    {
      name: 'Weekly Service',
      price: '$10',
      period: 'per visit',
      badge: 'Most Popular',
      features: [
        'Weekly scheduled visits',
        'Priority booking',
        'Keeps walkways & lawn clear',
        'Hassle-free maintenance'
      ],
      buttonText: 'Start Weekly'
    },
    {
      name: 'Bi-Weekly Service',
      price: '$15',
      period: 'per visit',
      badge: 'Great Value',
      features: [
        'Every other week service',
        'Flexible rescheduling',
        'Seasonal planning',
        'Great for routine upkeep'
      ],
      buttonText: 'Choose Bi-Weekly'
    }
  ] as const;

  return (
    <section id="pricing" className="py-20 bg-sage-light/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary">Simple, Fair Pricing</h2>
          <p className="text-muted-foreground mt-3">
            Choose the service schedule that works best for your needs in University Heights, OH.
          </p>
        </div>

        {/* Trash Can Powerwashing */}
        <h3 className="text-2xl font-semibold text-primary mb-6 text-center">Trash Can Powerwashing</h3>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {trashCanTiers.map((t, idx) => (
            <Tier key={idx} {...t} />
          ))}
        </div>

        {/* Leaf Removal */}
        <h3 className="text-2xl font-semibold text-primary mb-6 text-center">Leaf Removal</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {leafRemovalTiers.map((t, idx) => (
            <Tier key={idx} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
