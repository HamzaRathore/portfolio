import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Particles from "@/lib/Particles";
import profilePic from "@/assets/profile-image.jpg";
import heroBackground from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const services = [
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js + Express.js Developer",
    "Python Developer",
    "Web Scraping",
    "Database Architect",
    "API Developer"
  ];

  useEffect(() => {
    const currentService = services[currentServiceIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (typedText.length < currentService.length) {
          setTypedText(currentService.substring(0, typedText.length + 1));
        } else {
          // Pause before deleting
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        // Deleting
        if (typedText.length > 0) {
          setTypedText(currentService.substring(0, typedText.length - 1));
        } else {
          // Move to next service
          setIsDeleting(false);
          setCurrentServiceIndex((prev) => (prev + 1) % services.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentServiceIndex]);

  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url(${heroBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "scroll",
      }}
    >
      {/* Particles Background */}
      <Particles
        quantity={1000}
        ease={80}
        vx={0.1}
        vy={0.1}
        color="#64FFDA"
        refresh
        className="absolute inset-0"
      />
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-secondary/20 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: "1s" }}></div>

      <div className="container mx-auto px-6 z-10 py-8">
        <div className="max-w-4xl mx-auto text-center space-y-2 animate-fade-in">
          {/* Profile Image with Glow */}
          <div className="relative inline-block mt-6 sm:mt-8 md:mt-12">
            <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-56  rounded-full bg-gradient-to-br from-primary to-glow-secondary p-1 animate-glow-pulse">
              <div className="w-full h-full rounded-full overflow-hidden bg-background">
                <img
                  src={profilePic}
                  alt="Software Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg md:text-xl text-muted-foreground font-mono">
              Hello, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground">
              Software Engineer
            </h1>
            <div className="h-12 flex items-center justify-center">
              <span className="text-2xl md:text-3xl text-primary font-mono">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Crafting elegant solutions to complex problems with modern web technologies.
              Passionate about creating exceptional user experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all"
              onClick={() => window.open('/Hamza_resume.pdf', '_blank')}
            >
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={scrollToPortfolio}
            >
              View Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
