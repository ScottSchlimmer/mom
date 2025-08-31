import { Button } from "@/components/ui/button";

export default function PropertiesSection() {
  const properties = [
    {
      id: 1,
      price: "$875,000",
      title: "Waterfront Villa",
      address: "123 Ocean Breeze Drive, Gulf Shores",
      description: "4 bed, 3 bath waterfront home with private dock and stunning sunset views.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Waterfront home with dock"
    },
    {
      id: 2,
      price: "$625,000",
      title: "Beachfront Condo",
      address: "456 Coastal Highway, Panama City",
      description: "3 bed, 2 bath beachfront condo with panoramic Gulf views and resort amenities.",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Beachfront condo with ocean view"
    },
    {
      id: 3,
      price: "$450,000",
      title: "Beach Cottage",
      address: "789 Seashell Lane, Clearwater",
      description: "2 bed, 2 bath cottage just steps from the beach with tropical garden.",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Charming beach cottage"
    }
  ];

  return (
    <section id="properties" className="py-20 bg-background" data-testid="properties-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="properties-title">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="properties-subtitle">
            Discover your perfect Florida home in paradise
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div 
              key={property.id}
              className="bg-card rounded-lg shadow-lg overflow-hidden border border-border hover:shadow-xl transition-shadow"
              data-testid={`property-card-${property.id}`}
            >
              <img 
                src={property.image}
                alt={property.alt}
                className="w-full h-64 object-cover"
                data-testid={`property-image-${property.id}`}
              />
              <div className="p-6">
                <div className="text-2xl font-bold text-primary mb-2" data-testid={`property-price-${property.id}`}>
                  {property.price}
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid={`property-title-${property.id}`}>
                  {property.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`property-address-${property.id}`}>
                  {property.address}
                </p>
                <p className="text-sm text-muted-foreground" data-testid={`property-description-${property.id}`}>
                  {property.description}
                </p>
                <Button 
                  className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid={`button-view-details-${property.id}`}
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-3 font-semibold"
            data-testid="button-view-all-properties"
          >
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}
