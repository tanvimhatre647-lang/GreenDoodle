import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah Chen",
      rating: 5,
      comment: "Absolutely love my bamboo notebook set! The quality is amazing and knowing it's eco-friendly makes me feel even better about my purchase.",
      product: "Bamboo Journal Collection",
      verified: true,
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      rating: 5,
      comment: "The recycled paper sticky notes are perfect for my office. Great quality, beautiful colors, and sustainable too!",
      product: "Eco Sticky Notes Set",
      verified: true,
    },
    {
      id: 3,
      name: "Emma Thompson",
      rating: 4,
      comment: "Beautiful handcrafted desk organizer. It's functional and looks amazing in my home office. Highly recommend!",
      product: "Bamboo Desk Organizer",
      verified: true,
    },
    {
      id: 4,
      name: "David Kim",
      rating: 5,
      comment: "Fast shipping and excellent customer service. The plant-based pens write smoothly and the packaging was plastic-free!",
      product: "Eco-Friendly Pen Set",
      verified: true,
    },
    {
      id: 5,
      name: "Lisa Park",
      rating: 5,
      comment: "The decorative items transformed my workspace into a calming, natural environment. Quality exceeded my expectations!",
      product: "Natural Decor Bundle",
      verified: true,
    },
    {
      id: 6,
      name: "Alex Johnson",
      rating: 4,
      comment: "Great selection of sustainable products. The paper quality is fantastic and I love supporting an eco-conscious brand.",
      product: "Recycled Paper Collection",
      verified: true,
    },
  ];

  const averageRating = 4.8;
  const totalReviews = 247;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-caveat font-bold text-primary mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex items-center">
              {renderStars(5)}
            </div>
            <span className="text-lg font-semibold text-foreground">
              {averageRating}
            </span>
          </div>
          <p className="text-muted-foreground">
            Based on {totalReviews}+ verified reviews
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="border-border/50 hover:border-primary/30 transition-colors duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    {renderStars(review.rating)}
                  </div>
                  {review.verified && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                
                <p className="text-foreground mb-4 leading-relaxed">
                  "{review.comment}"
                </p>
                
                <div className="border-t border-border/30 pt-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{review.name}</p>
                      <p className="text-sm text-muted-foreground">{review.product}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-8">
          <button className="inline-flex items-center px-6 py-2 border border-primary/30 rounded-md text-primary hover:bg-primary/5 transition-colors duration-200">
            View All Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;