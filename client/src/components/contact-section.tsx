import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message,
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            {/* Peaceful Florida beach scene with clear blue water and swaying palm trees */}
            <img 
              src="https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Peaceful Florida beach with palm trees" 
              className="rounded-lg shadow-lg mb-8"
              data-testid="contact-image"
            />
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4" data-testid="contact-email">
                <div className="text-2xl">📧</div>
                <div>
                  <h3 className="font-semibold text-foreground">Email Us</h3>
                  <a 
                    href="mailto:StaceyUnderwood727@gmail.com" 
                    className="text-primary hover:text-primary/80 transition-colors"
                    data-testid="link-email"
                  >
                    StaceyUnderwood727@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="contact-phone">
                <div className="text-2xl">📱</div>
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <p className="text-muted-foreground">(727) 501-6667</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="contact-address">
                <div className="text-2xl">🏢</div>
                <div>
                  <h3 className="font-semibold text-foreground">Visit Our Office</h3>
                  <p className="text-muted-foreground">
                    123 Gulf Breeze Blvd<br />
                    Pensacola, FL 32561
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-8 rounded-lg shadow-lg border border-border">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <Label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2">
                  Full Name *
                </Label>
                <Input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required 
                  className="w-full"
                  placeholder="Enter your full name"
                  data-testid="input-name"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
                  Email Address *
                </Label>
                <Input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required 
                  className="w-full"
                  placeholder="Enter your email address"
                  data-testid="input-email"
                />
              </div>
              
              <div>
                <Label htmlFor="phone" className="block text-sm font-medium text-card-foreground mb-2">
                  Phone Number
                </Label>
                <Input 
                  type="tel" 
                  id="phone" 
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full"
                  placeholder="Enter your phone number"
                  data-testid="input-phone"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-medium text-card-foreground mb-2">
                  Message *
                </Label>
                <Textarea 
                  id="message" 
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  rows={5}
                  required 
                  className="w-full resize-vertical"
                  placeholder="Tell us about your move plans, current location, timeline, and any specific needs..."
                  data-testid="textarea-message"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 px-6 text-lg font-semibold shadow-lg"
                disabled={contactMutation.isPending}
                data-testid="button-submit-contact"
              >
                {contactMutation.isPending ? "Sending..." : "Start My Florida Move"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
