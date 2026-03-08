import { Button } from "@/components/ui/button";
import { socialLinks, CONTACT_INFO } from "@/constants";
import { Mail, Phone, MapPin, Heart, Code, ArrowUp } from "lucide-react";
import logo from "@/assets/logo.png";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", href: "about" },
    { name: "Portfolio", href: "portfolio" },
    { name: "Services", href: "services" },
    { name: "Experience", href: "experience" },
    { name: "Contact", href: "contact" }
  ];

  const services = [
    "Architecture Design",
    "Interior Design",
    "Landscape Design",
    "Retail & Showroom Design",
    "AI-Assisted Design"
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-dark border-t border-border">
      <div className="container mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12  rounded-lg flex items-center justify-center mr-4">
                  <img src={logo} alt="Logo" />
                </div>
                <div>
                  <div className="text-lg font-bold text-neon-primary">{CONTACT_INFO.name}</div>
                  <div className="text-sm text-muted-foreground">{CONTACT_INFO.title}</div>
                </div>
              </div>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                Creating innovative architectural solutions that blend traditional design principles 
                with cutting-edge AI technology.
              </p>
              <div className="flex gap-4 flex-wrap">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center 
                          bg-muted/50 text-foreground/70 
                          transition-all duration-300 group hover:text-white hover:scale-110 ${social.hover}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-neon-secondary mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-foreground/70 hover:text-neon-primary transition-colors underline-neon"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-neon-secondary mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service} className="text-foreground/70 flex items-center">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-neon-secondary mb-6">Get in Touch</h4>
              <div className="space-y-4">
                <a 
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center text-foreground/70 hover:text-primary transition-colors group"
                >
                  <Mail className="h-4 w-4 mr-3 text-primary group-hover:animate-bounce" />
                  <span className="text-sm">{CONTACT_INFO.email}</span>
                </a>
                <a 
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center text-foreground/70 hover:text-secondary transition-colors group"
                >
                  <Phone className="h-5 w-5 mr-3 text-secondary group-hover:animate-pulse" />
                  <span className="text-sm">{CONTACT_INFO.phone}</span>
                </a>
                <div className="flex items-center text-foreground/70">
                  <MapPin className="h-5 w-5 mr-3 text-accent" />
                  <span className="text-sm">{CONTACT_INFO.location}</span>
                </div>
              </div>
              <div className="mt-6">
                <Button 
                  variant="neonPrimary" 
                  size="sm"
                  onClick={() => scrollToSection('contact')}
                >
                  Start Project
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-border">
              <div className="text-center space-x-6 text-sm text-muted-foreground">
                <span>© {currentYear} {CONTACT_INFO.name}. All rights reserved.</span>
              </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;