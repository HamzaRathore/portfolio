import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  Code, 
  Database, 
  Layout, 
  Server, 
  ShoppingCart, 
  ArrowRight,
  Zap,
  Lightbulb,
  Layers
} from "lucide-react";

const Services = () => {
  const navigate = useNavigate();
  const services = [
    {
      id: "full-stack-development",
      icon: Layers,
      title: "Full Stack Development",
      description: "Complete MERN stack solutions from frontend to backend, including database design and deployment.",
      features: ["React.js Development", "Node.js & Express.js", "MongoDB Integration", "REST API Design"],
      color: "primary"
    },
    {
      id: "frontend-development",
      icon: Layout,
      title: "Frontend Development",
      description: "Modern, responsive, and user-friendly interfaces with the latest web technologies.",
      features: ["React.js & Next.js", "Responsive Design", "Tailwind CSS", "Performance Optimization"],
      color: "secondary"
    },
    {
      id: "backend-development",
      icon: Server,
      title: "Backend Development",
      description: "Robust server-side applications with secure APIs and efficient database management.",
      features: ["Node.js & Express", "REST & GraphQL APIs", "Authentication & Authorization", "Database Design"],
      color: "accent"
    },
    {
      id: "ecommerce-solutions",
      icon: ShoppingCart, 
      title: "E-Commerce Solutions",
      description: "Complete e-commerce platforms with payment integration and inventory management.",
      features: ["Payment Gateway Integration", "Product Management", "Order Processing", "Admin Dashboards"],
      color: "primary"
    },
    {
      id: "custom-dashboards",
      icon: Code,
      title: "Custom Dashboards",
      description: "Feature-rich admin panels and user dashboards tailored to your business needs.",
      features: ["Admin Panels", "User Dashboards", "Analytics Integration", "Real-time Updates"],
      color: "secondary"
    },
    {
      id: "database-solutions",
      icon: Database,
      title: "Database Solutions",
      description: "Efficient database design, optimization, and migration services for scalable applications.",
      features: ["MongoDB Design", "Data Modeling", "Query Optimization", "Database Migration"],
      color: "accent"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          icon: 'text-primary',
          border: 'border-primary/30 hover:border-primary/60',
          glow: 'hover:shadow-glow-cyan'
        };
      case 'secondary':
        return {
          icon: 'text-secondary',
          border: 'border-secondary/30 hover:border-secondary/60',
          glow: 'hover:shadow-glow-purple'
        };
      case 'accent':
        return {
          icon: 'text-accent',
          border: 'border-accent/30 hover:border-accent/60',
          glow: 'hover:shadow-glow-blue'
        };
      default:
        return {
          icon: 'text-primary',
          border: 'border-primary/30 hover:border-primary/60',
          glow: 'hover:shadow-glow-cyan'
        };
    }
  };

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-neon-primary">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-neon-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional MERN stack development services to bring your ideas to life
          </p>
        </div>

        {/* Innovation Callout */}
        <Card className="card-neon mb-16 overflow-hidden relative">
          <div className="absolute top-4 right-4">
            <Zap className="h-8 w-8 text-yellow-400 animate-pulse" />
          </div>
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-4">
              <Lightbulb className="h-12 w-12 text-neon-secondary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-neon-secondary">
              Modern Web Solutions
            </h3>
            <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
              I combine modern web technologies with best practices to deliver scalable, efficient, 
              and user-friendly applications. Every project benefits from clean code, optimal performance, 
              and seamless user experiences.
            </p>
          </CardContent>
        </Card>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colorClasses = getColorClasses(service.color);
            
            return (
              <Card 
                key={service.title}
                className={`card-neon p-6 border-2 ${colorClasses.border} ${colorClasses.glow} transition-all duration-300 group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-lg bg-muted/50 mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className={`h-8 w-8 ${colorClasses.icon}`} />
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-neon-primary transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={feature} 
                        className="flex items-center text-sm text-muted-foreground"
                        style={{ animationDelay: `${(index * 0.1) + (featureIndex * 0.05)}s` }}
                      >
                        <Code className="h-3 w-3 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    variant="portfolio" 
                    size="sm" 
                    className="w-full group-hover:scale-105 transition-transform duration-300"
                    onClick={() => navigate(`/service/${service.id}`)}
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Process Section */}
        <Card className="card-neon p-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">My Development Process</h3>
            <p className="text-muted-foreground">
              A structured approach that ensures high-quality results for every project
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your requirements, goals, and target audience"
              },
              {
                step: "02",
                title: "Planning",
                description: "Creating technical specifications and project architecture"
              },
              {
                step: "03",
                title: "Development",
                description: "Building your application with clean, maintainable code"
              },
              {
                step: "04",
                title: "Deployment",
                description: "Testing, optimization, and launching your application"
              }
            ].map((phase, index) => (
              <div 
                key={phase.step}
                className="text-center group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-neon-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-primary-foreground font-bold text-lg">{phase.step}</span>
                </div>
                <h4 className="font-semibold text-lg mb-2 group-hover:text-neon-primary transition-colors">
                  {phase.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold mb-4">Ready to Start Your Project?</h3>
          <p className="text-muted-foreground mb-8">
            Let's discuss how I can help bring your web application to life
          </p>
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;