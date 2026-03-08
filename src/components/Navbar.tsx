import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUp, Home, User, Briefcase, Settings, Award, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { socialLinksForNavbar, SOCIAL_LINKS } from "@/constants";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on the home page
  const isHomePage = location.pathname === '/';

  const navigationItems = [
    { name: "Home", href: "hero", icon: Home },
    { name: "About", href: "about", icon: User },
    { name: "Portfolio", href: "portfolio", icon: Briefcase },
    { name: "Services", href: "services", icon: Settings },
    { name: "Experience", href: "experience", icon: Award },
    { name: "Contact", href: "contact", icon: Mail }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Only update active section if we're on the home page
      if (isHomePage) {
        const sections = navigationItems.map(item => item.href);
        const currentSection = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom >= 100;
          }
          return false;
        });

        if (currentSection) {
          setActiveSection(currentSection);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  const scrollToSection = (sectionId: string) => {
    // If we're not on home page, navigate to home first then scroll
    if (!isHomePage) {
      navigate('/');
      // Wait for navigation to complete then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }, 100);
    } else {
      // If we're on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    if (!isHomePage) {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300  ${isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
            : 'bg-transparent'
          }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer group"
              onClick={() => scrollToTop()}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:shadow-glow-cyan transition-all duration-300">
                  <span className=" ">
                    <img src ={logo}/>
                    </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-neon-primary rounded-full animate-pulse"></div>
              </div>
              <div className="ml-4">
                <div className="text-lg font-bold text-neon-primary">Muhammad Hamza</div>
                <div className="text-xs text-muted-foreground">@Software Engineer</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative font-medium transition-colors duration-300 underline-neon ${activeSection === item.href && isHomePage
                      ? 'text-neon-primary'
                      : 'text-foreground hover:text-neon-primary'
                    }`}
                >
                  {item.name}
                  {activeSection === item.href && isHomePage && (
                    <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-neon-primary"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <div>
              <Button
                variant="neonPrimary"
                onClick={() => scrollToSection('contact')}
              >
                Let's Talk
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Left Vertical Navigation - Desktop & Tablet */}
      {/* <div className="fixed left-1 top-1/2 lg:mt-7 transform -translate-y-1/2 z-40 hidden md:block">
        <div className="flex flex-col space-y-4 bg-background/90 backdrop-blur-md rounded-2xl p-4 border border-border shadow-lg">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`group relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${activeSection === item.href
                    ? 'bg-primary text-primary-foreground shadow-glow-cyan'
                    : 'bg-muted hover:bg-primary/20 text-muted-foreground hover:text-primary'
                  }`}
                title={item.name}
              >
                <IconComponent className="w-5 h-5" />
                {activeSection === item.href && (
                  <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-primary rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div> */}

      {/* Right Social Icons - Desktop & Tablet */}
      <div className="fixed right-3 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
        <div className="flex flex-col space-y-4 bg-background/90 backdrop-blur-md rounded-2xl p-4 border border-primary/30 shadow-glow-cyan">
          {socialLinksForNavbar.map((social) => {
            const IconComponent = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative w-10 h-10 rounded-xl flex items-center justify-center 
                  bg-card/50 border border-border/50 text-muted-foreground 
                  transition-all duration-300 transform hover:scale-110 hover:-translate-y-1
                  ${social.hoverColor} ${social.glowEffect}
                  before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-r 
                  before:from-primary/0 before:to-secondary/0 before:opacity-0 
                  hover:before:opacity-20 before:transition-opacity before:duration-300`}
                title={social.name}
              >
                <IconComponent className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            );
          })}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="bg-background/95 backdrop-blur-md border-t border-border">
          <div className="flex justify-between px-2 transition-all duration-300">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`flex flex-col items-center flex-1 py-2 transition-all duration-300 text-center 
              ${activeSection === item.href && isHomePage
                      ? "text-primary"
                      : "text-muted-foreground" 
                    }`}
                >
                  <div
                    className={`p-1.5 rounded-lg transition-all duration-300 
                ${activeSection === item.href && isHomePage
                        ? "bg-primary/20 shadow-glow-cyan"
                        : "hover:bg-muted"
                      }`}
                  >
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-[10px] sm:text-xs mt-1 font-medium hidden sm:block">
                    {item.name}
                  </span>
                  {activeSection === item.href && isHomePage && (
                    <div className="w-4 h-0.5 bg-primary rounded-full mt-1"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {isScrolled && (
        <Button
          variant="neonSecondary"
          size="icon"
          className="fixed lg:bottom-8 bottom-24 md:right-8 right-4 z-40 shadow-glow-purple bg-black"
          onClick={scrollToTop}
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}
      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button
          variant="whatsapp"
          size="icon"
          className="fixed lg:bottom-8 bottom-24 md:left-8 left-4 z-40"
        >
          <FaWhatsapp className="h-9 w-9" />
        </Button>
      </a>
    </>
  );
};

export default Navbar;