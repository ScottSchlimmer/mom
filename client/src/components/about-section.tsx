import sadPeopleSnowImage from "@assets/generated_images/Sad_people_in_snow_b748bc66.png";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="about-title">
              About Us
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid="about-description">
              We're a boutique real estate company that specializes in helping people from cold climates make the move to Florida with zero stress. Trade your snow boots for flip-flops — without lifting a finger.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center" data-testid="stat-successful-moves">
                <div className="text-3xl font-bold text-primary">1,000+</div>
                <div className="text-sm text-muted-foreground">Successful Moves</div>
              </div>
              <div className="text-center" data-testid="stat-years-experience">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* Sad people struggling in the snow - contrast to Florida lifestyle */}
            <img 
              src={sadPeopleSnowImage}
              alt="People struggling in cold winter weather" 
              className="rounded-lg shadow-lg"
              data-testid="image-snow-contrast"
            />
            {/* Stunning Florida sunset over calm ocean waters */}
            <img 
              src="https://images.unsplash.com/photo-1519046904884-53103b34b206?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
              alt="Florida sunset over ocean" 
              className="rounded-lg shadow-lg mt-8"
              data-testid="image-sunset"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
