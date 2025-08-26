import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Sarah Johnson',
      location: 'Richmond, VA',
      rating: 5,
      text: 'PowerPlay transformed our yard! The trash can cleaning was amazing - they removed odors I thought were permanent. Weekly service keeps everything spotless.',
      service: 'Weekly Service'
    },
    {
      name: 'Mike Chen',
      location: 'Henrico, VA',
      rating: 5,
      text: 'Best yard service we\'ve used. They\'re reliable, thorough, and reasonably priced. Our fall leaf cleanup was done perfectly and on time.',
      service: 'Leaf Cleanup'
    },
    {
      name: 'Linda Martinez',
      location: 'Glen Allen, VA',
      rating: 5,
      text: 'Professional and courteous team. They go above and beyond with general yard tasks. My neighbors keep asking who we use!',
      service: 'General Yard Tasks'
    },
    {
      name: 'David Thompson',
      location: 'Short Pump, VA',
      rating: 5,
      text: 'The bi-weekly service is perfect for our busy schedule. Great communication and they always leave our property looking immaculate.',
      service: 'Bi-Weekly Service'
    },
    {
      name: 'Jennifer Adams',
      location: 'Midlothian, VA',
      rating: 5,
      text: 'Exceptional power washing service! Our trash cans look brand new every time. Worth every penny for the peace of mind.',
      service: 'Power Washing'
    },
    {
      name: 'Robert Wilson',
      location: 'Mechanicsville, VA',
      rating: 5,
      text: 'Started with one-time service and immediately signed up for weekly. They\'re that good! Highly recommend PowerPlay.',
      service: 'One-Time Service'
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-4 w-4 ${
              i < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
            }`} 
          />
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. See why hundreds of Richmond-area residents trust PowerPlay with their outdoor spaces.
          </p>
          <div className="flex items-center justify-center space-x-2 mt-6">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-current" />
              ))}
            </div>
            <span className="text-lg font-semibold text-foreground">4.9/5</span>
            <span className="text-muted-foreground">from 200+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="bg-card border-sage/20 hover:shadow-md transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  {renderStars(review.rating)}
                  <span className="text-xs text-muted-foreground bg-sage-light px-2 py-1 rounded">
                    {review.service}
                  </span>
                </div>
                
                <p className="text-foreground mb-4 leading-relaxed">"{review.text}"</p>
                
                <div className="border-t border-sage/20 pt-4">
                  <p className="font-semibold text-primary text-sm">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Ready to join our satisfied customers?
          </p>
          <div className="inline-flex items-center space-x-4">
            <span className="text-2xl font-bold text-forest">(804) 555-3555</span>
            <span className="text-muted-foreground">Call today for your free quote!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;