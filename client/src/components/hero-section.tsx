import { Button } from "@/components/ui/button";
import saintPeteBeachImage from "@assets/generated_images/Saint_Pete_Beach_sunset_scene_610390a8.png";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center" data-testid="hero-section">
      {/* Beautiful Florida beach panorama with turquoise waters and white sand */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url(${saintPeteBeachImage})`
        }}
        data-testid="hero-background-image"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight floating-animation"
          data-testid="hero-headline"
        >
          From Snow to Sunshine — We Handle Every Step
        </h1>
        <p 
          className="text-xl sm:text-2xl mb-8 text-white/90 max-w-2xl mx-auto"
          data-testid="hero-subheading"
        >
          Your Warm-Weather Move, Made Effortless. You dream, we deliver.
        </p>
        <div className="flex justify-center">
          <Button 
            onClick={() => scrollToSection("contact")}
            className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold shadow-lg"
            data-testid="button-start-move"
          >
            Start Your Move Today
          </Button>
        </div>
      </div>
    </section>
  );
}
