import sunsetCoupleImage from "@assets/mnB1BPUQbLEZdFqhNb3WV_1756661402811.png";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background" data-testid="contact-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="contact-title">
            Your warm-weather move starts here
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="contact-subtitle">
            Ready to trade snow for sunshine? Let's start your effortless move to Florida.
          </p>
        </div>
        
        <div className="text-center max-w-2xl mx-auto">
          {/* Romantic sunset scene with couple and boats in background */}
          <img 
            src={sunsetCoupleImage}
            alt="Couple enjoying sunset with boats in background" 
            className="rounded-lg shadow-lg mb-8 w-full"
            data-testid="contact-image"
          />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-lg mx-auto">
            <div className="flex flex-col items-center space-y-2" data-testid="contact-email">
              <div className="text-4xl">📧</div>
              <h3 className="font-semibold text-foreground">Email Us</h3>
              <a 
                href="mailto:StaceyUnderwood727@gmail.com" 
                className="text-primary hover:text-primary/80 transition-colors text-center"
                data-testid="link-email"
              >
                StaceyUnderwood727@gmail.com
              </a>
            </div>
            
            <div className="flex flex-col items-center space-y-2" data-testid="contact-phone">
              <div className="text-4xl">📱</div>
              <h3 className="font-semibold text-foreground">Call Us</h3>
              <a 
                href="tel:+17275016667" 
                className="text-primary hover:text-primary/80 transition-colors"
                data-testid="link-phone"
              >
                (727) 501-6667
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}