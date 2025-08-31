export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      rating: "⭐⭐⭐⭐⭐",
      quote: "I didn't lift a finger — Gulf Breeze handled everything. Best move of my life.",
      name: "Sarah Johnson",
      location: "From Minnesota to Sarasota"
    },
    {
      id: 2,
      rating: "⭐⭐⭐⭐⭐",
      quote: "We went from snow storms to beach walks without any stress. Gulf Breeze made it seamless.",
      name: "Mike & Linda Chen",
      location: "From Chicago to Naples"
    },
    {
      id: 3,
      rating: "⭐⭐⭐⭐⭐",
      quote: "True white-glove service. They coordinated everything from contractors to our moving truck.",
      name: "Robert Martinez",
      location: "From New York to Fort Myers"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-muted" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="testimonials-subtitle">
            Hear from families who made their dream move to Florida
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-card p-8 rounded-lg shadow-sm border border-border"
              data-testid={`testimonial-card-${testimonial.id}`}
            >
              <div className="flex mb-4">
                <span className="text-accent" data-testid={`testimonial-rating-${testimonial.id}`}>
                  {testimonial.rating}
                </span>
              </div>
              <p className="text-card-foreground mb-6 italic" data-testid={`testimonial-quote-${testimonial.id}`}>
                "{testimonial.quote}"
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-semibold text-card-foreground" data-testid={`testimonial-name-${testimonial.id}`}>
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground" data-testid={`testimonial-location-${testimonial.id}`}>
                  {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
