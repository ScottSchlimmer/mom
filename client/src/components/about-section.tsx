import sadPeopleSnowImage from "@assets/generated_images/Sad_people_in_snow_b748bc66.png";
import beachSceneImage from "@assets/7t4oslnRI5OrtoCoStWux_1756660699404.jpg";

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
            {/* Beautiful Florida beach scene with palm trees and umbrellas */}
            <img 
              src={beachSceneImage}
              alt="Beautiful Florida beach with palm trees and umbrellas" 
              className="rounded-lg shadow-lg mt-8"
              data-testid="image-beach-scene"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
