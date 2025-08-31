export default function ServicesSection() {
  const services = [
    {
      icon: "🏡",
      title: "Property Search",
      description: "We find your perfect Florida home based on your lifestyle and preferences.",
      testId: "service-property-search"
    },
    {
      icon: "🔧",
      title: "Contractor Coordination",
      description: "We manage all repairs, renovations, and improvements from start to finish.",
      testId: "service-contractor-coordination"
    },
    {
      icon: "📋",
      title: "Inspection Services",
      description: "Complete property inspections and safety assessments handled seamlessly.",
      testId: "service-inspection"
    },
    {
      icon: "📦",
      title: "Moving Coordination",
      description: "Full moving logistics from packing to unpacking in your new Florida home.",
      testId: "service-moving"
    },
    {
      icon: "💡",
      title: "Utility Setup",
      description: "Electricity, plumbing, internet, and all utilities ready on day one.",
      testId: "service-utilities"
    },
    {
      icon: "✨",
      title: "White-Glove Service",
      description: "Concierge-level attention to every detail of your relocation process.",
      testId: "service-white-glove"
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="services-description">
            We coordinate contractors, repairs, electricians, plumbers, inspectors, movers, and more — so you just sign and smile. Full-service, white-glove simplicity for your warm-weather move.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
              data-testid={service.testId}
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
