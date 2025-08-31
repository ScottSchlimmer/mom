export default function Footer() {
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
    <footer className="bg-foreground text-background py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div data-testid="footer-company-info">
            <h3 className="text-xl font-bold mb-4">Gulf Breeze Real Estate Group</h3>
            <p className="text-background/80">Making your warm-weather move effortless, one family at a time.</p>
          </div>
          
          <div data-testid="footer-quick-links">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection("about")}
                className="block text-background/80 hover:text-background transition-colors"
                data-testid="footer-link-about"
              >
                About Us
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="block text-background/80 hover:text-background transition-colors"
                data-testid="footer-link-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("properties")}
                className="block text-background/80 hover:text-background transition-colors"
                data-testid="footer-link-properties"
              >
                Properties
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block text-background/80 hover:text-background transition-colors"
                data-testid="footer-link-contact"
              >
                Contact
              </button>
            </div>
          </div>
          
          <div data-testid="footer-contact-info">
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-background/80">
              <p>
                📧 <a 
                  href="mailto:StaceyUnderwood727@gmail.com" 
                  className="hover:text-background transition-colors"
                  data-testid="footer-email-link"
                >
                  StaceyUnderwood727@gmail.com
                </a>
              </p>
              <p data-testid="footer-phone">(555) 123-GULF</p>
              <p data-testid="footer-location">🏢 Pensacola, FL</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-background/60" data-testid="footer-copyright">
          <p>
            &copy; 2024 Gulf Breeze Real Estate Group. All rights reserved. | 
            <a 
              href="mailto:StaceyUnderwood727@gmail.com" 
              className="hover:text-background transition-colors ml-2"
              data-testid="footer-copyright-email"
            >
              StaceyUnderwood727@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
