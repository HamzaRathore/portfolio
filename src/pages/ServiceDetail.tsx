import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowLeft, 
  CheckCircle, 
  Building2, 
  Palette, 
  Trees, 
  Store, 
  Brain,
  ExternalLink,
  Clock,
  DollarSign,
  Users,
  Award
} from "lucide-react";

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      id: "architecture-building-design",
      icon: Building2,
      title: "Architecture & Building Design",
      description: "Complete architectural solutions from concept to completion, including residential, commercial, and institutional projects.",
      fullDescription: "My architectural services encompass the entire design process from initial concept development to construction documentation. I specialize in creating innovative, sustainable, and functional buildings that respond to client needs, site conditions, and environmental considerations. My approach combines traditional architectural principles with modern technology and sustainable practices.",
      features: ["Conceptual Design", "Technical Drawings", "3D Visualization", "Building Permits"],
      color: "primary",
      priceRange: "$10,000 - $50,000",
      duration: "3-8 months",
      teamSize: "2-4 professionals",
      deliverables: [
        "Conceptual design sketches and diagrams",
        "Detailed architectural drawings (plans, sections, elevations)",
        "3D renderings and visualizations",
        "Technical specifications",
        "Building permit documentation",
        "Construction administration support"
      ],
      process: [
        {
          step: "Initial Consultation",
          description: "Understanding your vision, budget, and requirements",
          duration: "1-2 weeks"
        },
        {
          step: "Site Analysis",
          description: "Comprehensive site evaluation and feasibility study",
          duration: "1 week"
        },
        {
          step: "Conceptual Design",
          description: "Initial design concepts and layout options",
          duration: "2-3 weeks"
        },
        {
          step: "Design Development",
          description: "Refined designs with detailed specifications",
          duration: "3-4 weeks"
        },
        {
          step: "Technical Documentation",
          description: "Construction drawings and permit documentation",
          duration: "4-6 weeks"
        },
        {
          step: "Construction Support",
          description: "Construction administration and project oversight",
          duration: "Ongoing"
        }
      ],
      benefits: [
        "Increased property value through thoughtful design",
        "Energy-efficient and sustainable solutions",
        "Compliance with all building codes and regulations",
        "Optimized space utilization and functionality",
        "Professional project management throughout",
        "Long-term cost savings through quality design"
      ],
      expertise: [
        "Residential architecture (houses, apartments, condos)",
        "Commercial buildings (offices, retail, restaurants)",
        "Institutional projects (schools, healthcare facilities)",
        "Sustainable and green building design",
        "Historic renovation and adaptive reuse",
        "Accessibility and universal design principles"
      ],
      testimonials: [
        {
          client: "Sarah Ahmad",
          project: "Modern Family Home",
          feedback: "The architectural design exceeded our expectations. The space is both beautiful and highly functional for our growing family."
        },
        {
          client: "Metro Business Center",
          project: "Office Complex",
          feedback: "Professional service from start to finish. The building design has significantly improved our business operations."
        }
      ]
    },
    {
      id: "interior-design",
      icon: Palette,
      title: "Interior Design",
      description: "Transform spaces with innovative interior solutions that blend functionality with aesthetic appeal.",
      fullDescription: "My interior design services focus on creating spaces that are not only visually stunning but also highly functional and tailored to your lifestyle. I work with both residential and commercial clients to develop comprehensive interior solutions that reflect their personality, brand, or functional requirements while optimizing space usage and creating pleasant environments.",
      features: ["Space Planning", "Material Selection", "Lighting Design", "Furniture Layout"],
      color: "secondary",
      priceRange: "$5,000 - $30,000",
      duration: "2-5 months",
      teamSize: "1-3 professionals",
      deliverables: [
        "Comprehensive space planning layouts",
        "Color and material palette selection",
        "Furniture and fixture specifications",
        "Lighting design plans",
        "3D renderings and mood boards",
        "Procurement and installation coordination"
      ],
      process: [
        {
          step: "Design Brief",
          description: "Understanding your style preferences and functional needs",
          duration: "1 week"
        },
        {
          step: "Space Assessment",
          description: "Detailed measurement and analysis of existing space",
          duration: "1 week"
        },
        {
          step: "Concept Development",
          description: "Initial design concepts and style direction",
          duration: "2 weeks"
        },
        {
          step: "Design Refinement",
          description: "Detailed design development and material selection",
          duration: "2-3 weeks"
        },
        {
          step: "Documentation",
          description: "Final drawings, specifications, and procurement lists",
          duration: "1-2 weeks"
        },
        {
          step: "Implementation",
          description: "Procurement, delivery, and installation coordination",
          duration: "4-8 weeks"
        }
      ],
      benefits: [
        "Enhanced comfort and functionality of your space",
        "Professional material and color coordination",
        "Optimized space utilization and storage solutions",
        "Increased property value and appeal",
        "Stress-free design process with expert guidance",
        "Access to trade-only furnishings and materials"
      ],
      expertise: [
        "Residential interiors (living rooms, bedrooms, kitchens)",
        "Commercial spaces (offices, retail, restaurants)",
        "Space planning and layout optimization",
        "Color theory and material selection",
        "Lighting design and electrical planning",
        "Custom furniture design and specification"
      ],
      testimonials: [
        {
          client: "Fatima Khan",
          project: "Apartment Renovation",
          feedback: "The interior transformation was incredible. Every detail was thoughtfully planned and executed perfectly."
        },
        {
          client: "Tech Startup Office",
          project: "Modern Workspace",
          feedback: "The office design has boosted our team's productivity and created a great impression for clients."
        }
      ]
    },
    {
      id: "landscaping",
      icon: Trees,
      title: "Landscaping",
      description: "Create outdoor environments that complement architectural designs and enhance natural beauty.",
      fullDescription: "My landscaping services focus on creating sustainable, beautiful outdoor environments that enhance your property's value and provide enjoyable outdoor living spaces. I specialize in designing landscapes that work harmoniously with architecture while considering local climate, soil conditions, and maintenance requirements.",
      features: ["Garden Design", "Hardscape Planning", "Plant Selection", "Irrigation Systems"],
      color: "accent",
      priceRange: "$8,000 - $40,000",
      duration: "2-6 months",
      teamSize: "2-5 professionals",
      deliverables: [
        "Comprehensive landscape master plan",
        "Planting plans with detailed plant specifications",
        "Hardscape design and material selection",
        "Irrigation system design",
        "Maintenance guidelines and schedules",
        "Construction documentation and oversight"
      ],
      process: [
        {
          step: "Site Analysis",
          description: "Soil testing, drainage assessment, and climate evaluation",
          duration: "1-2 weeks"
        },
        {
          step: "Concept Design",
          description: "Initial landscape concepts and layout options",
          duration: "2 weeks"
        },
        {
          step: "Master Planning",
          description: "Detailed landscape master plan development",
          duration: "2-3 weeks"
        },
        {
          step: "Plant & Material Selection",
          description: "Specific plant varieties and hardscape materials",
          duration: "1-2 weeks"
        },
        {
          step: "Technical Documentation",
          description: "Construction drawings and installation specifications",
          duration: "2-3 weeks"
        },
        {
          step: "Installation Oversight",
          description: "Construction supervision and quality control",
          duration: "4-12 weeks"
        }
      ],
      benefits: [
        "Increased property value and curb appeal",
        "Sustainable and water-efficient landscape solutions",
        "Year-round visual interest and seasonal variety",
        "Improved outdoor living and entertainment spaces",
        "Environmental benefits including air purification",
        "Reduced long-term maintenance requirements"
      ],
      expertise: [
        "Residential garden design and planning",
        "Commercial landscape architecture",
        "Sustainable and drought-tolerant plant selection",
        "Water feature design and installation",
        "Hardscape design (patios, walkways, retaining walls)",
        "Irrigation system design and water management"
      ],
      testimonials: [
        {
          client: "Green Valley Community",
          project: "Community Garden",
          feedback: "The landscape design has created a beautiful gathering space that brings our community together."
        },
        {
          client: "Villa Owner",
          project: "Private Garden",
          feedback: "Our garden is now our favorite space in the house. The design is both beautiful and easy to maintain."
        }
      ]
    },
    {
      id: "furniture-showroom-design",
      icon: Store, 
      title: "Retail & Showroom Design",
      description: "Specialized retail space design optimized for product display and customer experience.",
      fullDescription: "My furniture showroom design services specialize in creating retail environments that maximize product visibility, enhance customer experience, and drive sales. I understand the unique challenges of furniture retail, including the need for flexible display systems, effective lighting, and intuitive customer flow patterns.",
      features: ["Retail Layout Optimization", "Custom Display Systems", "Customer Flow Analysis", "Brand Integration"],
      color: "primary",
      priceRange: "$15,000 - $60,000",
      duration: "3-6 months",
      teamSize: "2-4 professionals",
      deliverables: [
        "Comprehensive showroom layout and zoning plan",
        "Custom display system design",
        "Lighting design for product showcase",
        "Signage and wayfinding system",
        "Brand integration and visual merchandising guidelines",
        "Construction documentation and project management"
      ],
      process: [
        {
          step: "Brand & Market Analysis",
          description: "Understanding your brand, target customers, and competition",
          duration: "1-2 weeks"
        },
        {
          step: "Space Planning",
          description: "Optimal layout design for product categories and flow",
          duration: "2-3 weeks"
        },
        {
          step: "Display System Design",
          description: "Custom and flexible display solutions",
          duration: "2-3 weeks"
        },
        {
          step: "Lighting & Technical Design",
          description: "Detailed lighting and technical system plans",
          duration: "2 weeks"
        },
        {
          step: "Documentation",
          description: "Construction drawings and specifications",
          duration: "2-3 weeks"
        },
        {
          step: "Implementation",
          description: "Construction oversight and installation",
          duration: "6-12 weeks"
        }
      ],
      benefits: [
        "Increased sales through optimized product presentation",
        "Enhanced customer experience and satisfaction",
        "Flexible systems that adapt to changing inventory",
        "Professional brand image and market positioning",
        "Efficient use of retail space and reduced operational costs",
        "Competitive advantage in the furniture retail market"
      ],
      expertise: [
        "Furniture retail space planning and layout",
        "Custom display system design and fabrication",
        "Retail lighting design and implementation",
        "Visual merchandising and product presentation",
        "Customer flow optimization and wayfinding",
        "Point-of-sale integration and technology placement"
      ],
      testimonials: [
        {
          client: "Modern Living Furniture",
          project: "Flagship Showroom",
          feedback: "The showroom design has transformed our business. Sales have increased 40% since the renovation."
        },
        {
          client: "Premium Home Furnishings",
          project: "Multi-level Showroom",
          feedback: "Customers consistently compliment the showroom layout and find it easy to navigate and shop."
        }
      ]
    },
    {
      id: "ai-assisted-design",
      icon: Brain,
      title: "AI-Assisted Design Solutions",
      description: "Leverage cutting-edge AI tools to enhance design processes and create innovative solutions.",
      fullDescription: "My AI-assisted design services represent the future of architectural and design practice, combining traditional design expertise with cutting-edge artificial intelligence tools. This innovative approach allows for rapid iteration, optimization of design solutions, and exploration of possibilities that might not be immediately apparent through conventional methods.",
      features: ["AI Rendering", "Design Optimization", "Predictive Modeling", "Automated Drafting"],
      color: "secondary",
      priceRange: "$3,000 - $25,000",
      duration: "1-4 months",
      teamSize: "1-2 professionals",
      deliverables: [
        "AI-generated design variations and options",
        "Optimized design solutions based on performance criteria",
        "Rapid prototyping and visualization",
        "Predictive analysis for design performance",
        "Automated technical documentation",
        "Integration guidelines for AI tools in design workflow"
      ],
      process: [
        {
          step: "Requirements Analysis",
          description: "Defining design parameters and optimization criteria",
          duration: "1 week"
        },
        {
          step: "AI Model Setup",
          description: "Configuring AI tools and establishing design constraints",
          duration: "1 week"
        },
        {
          step: "Iterative Design Generation",
          description: "AI-assisted design exploration and refinement",
          duration: "2-4 weeks"
        },
        {
          step: "Performance Analysis",
          description: "Evaluating designs against performance metrics",
          duration: "1-2 weeks"
        },
        {
          step: "Optimization",
          description: "Fine-tuning designs based on AI recommendations",
          duration: "1-2 weeks"
        },
        {
          step: "Documentation",
          description: "Final design documentation and implementation guidance",
          duration: "1-2 weeks"
        }
      ],
      benefits: [
        "Faster design iteration and exploration of options",
        "Optimized solutions based on performance criteria",
        "Reduced design time and project costs",
        "Access to innovative design possibilities",
        "Data-driven design decisions",
        "Competitive advantage through cutting-edge technology"
      ],
      expertise: [
        "Machine learning applications in design",
        "Generative design and algorithmic solutions",
        "Performance-based design optimization",
        "AI-powered visualization and rendering",
        "Automated documentation and drafting",
        "Integration of AI tools with traditional design workflows"
      ],
      testimonials: [
        {
          client: "Tech Innovation Hub",
          project: "Smart Building Design",
          feedback: "The AI-assisted design process revealed opportunities we never would have considered. The results exceeded expectations."
        },
        {
          client: "Sustainable Development Corp",
          project: "Energy-Optimized Complex",
          feedback: "Using AI optimization saved us months of design time while achieving superior energy performance."
        }
      ]
    }
  ];

  const service = services.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Button onClick={() => navigate('/')} variant="neonPrimary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-gradient-dark pt-24">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={() => navigate(-1)} 
            variant="ghost" 
            className="mb-6 text-muted-foreground hover:text-neon-primary border"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Button>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 rounded-lg bg-muted/50">
              <Icon className="h-8 w-8 text-neon-primary" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-neon-primary">
                {service.title}
              </h1>
              <p className="text-xl text-muted-foreground mt-2">
                {service.description}
              </p>
            </div>
          </div>
        </div>

        {/* Service Overview */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Card className="card-neon mb-8">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-neon-secondary">Service Overview</h2>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {service.fullDescription}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Service Info Sidebar */}
          <div className="space-y-6">
            <Card className="card-neon">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-neon-secondary">Service Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-neon-primary" />
                    <div>
                      <label className="text-sm text-muted-foreground">Price Range</label>
                      <p className="text-foreground font-medium">{service.priceRange}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-neon-primary" />
                    <div>
                      <label className="text-sm text-muted-foreground">Timeline</label>
                      <p className="text-foreground font-medium">{service.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-neon-primary" />
                    <div>
                      <label className="text-sm text-muted-foreground">Team Size</label>
                      <p className="text-foreground font-medium">{service.teamSize}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-neon">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-4 text-neon-secondary">Get Started Today</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Ready to begin your project? Let's discuss your requirements and create something amazing together.
                </p>
                <Button 
                  variant="neonPrimary" 
                  className="w-full"
                  onClick={() => {
                    navigate('/');
                    setTimeout(() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Start Your Project
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Process & Benefits */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Process */}
          <Card className="card-neon">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Our Process</h2>
              <div className="space-y-6">
                {service.process.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-gradient-neon-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary-foreground font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-neon-primary mb-1">{step.step}</h3>
                      <p className="text-foreground/80 text-sm mb-1">{step.description}</p>
                      <Badge variant="outline" className="text-xs">{step.duration}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card className="card-neon">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Key Benefits</h2>
              <div className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/80">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Deliverables & Expertise */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Deliverables */}
          <Card className="card-neon">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-neon-secondary">What You'll Receive</h2>
              <div className="space-y-3">
                {service.deliverables.map((deliverable, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-neon-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/80">{deliverable}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Expertise */}
          <Card className="card-neon">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Areas of Expertise</h2>
              <div className="space-y-3">
                {service.expertise.map((area, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-neon-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/80">{area}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonials */}
        <Card className="card-neon mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-neon-secondary text-center">Client Testimonials</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {service.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-muted/20 p-6 rounded-lg">
                  <p className="text-foreground/80 italic mb-4">"{testimonial.feedback}"</p>
                  <div className="border-t border-muted pt-4">
                    <p className="font-semibold text-neon-primary">{testimonial.client}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and explore how this service can help you achieve your goals. Every successful project starts with a conversation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Start Your Project
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/')}
            >
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
