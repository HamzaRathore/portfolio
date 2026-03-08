import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, MapPin, ExternalLink, CheckCircle } from "lucide-react";
import { projectsDetails } from "@/constants";


const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const project = projectsDetails.find(p => p.id === parseInt(id || "0"));

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate('/')} variant="neonPrimary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Portfolio
          </Button>
        </div>
      </div>
    );
  }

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
            Back to Portfolio
          </Button>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <Badge variant="secondary" className="bg-gradient-neon-secondary">
              {project.category}
            </Badge>
            <div className="flex items-center text-muted-foreground">
              <Calendar className="h-4 w-4 mr-1" />
              {project.year}
            </div>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="h-4 w-4 mr-1" />
              {project.location}
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-neon-primary">
            {project.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            {project.description}
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-12">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-96 object-cover rounded-lg"
          />
        </div>

        {/* Project Details Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card className="card-neon">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-neon-secondary">Project Overview</h2>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {project.fullDescription}
                </p>
              </CardContent>
            </Card>

            {/* Challenges & Solutions */}
            <Card className="card-neon">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Challenges & Solutions</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-neon-primary">Key Challenges</h3>
                    <ul className="space-y-3">
                      {project.challenges?.map((challenge, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-foreground/80">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-neon-primary">Our Solutions</h3>
                    <ul className="space-y-3">
                      {project.solutions?.map((solution, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-foreground/80">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="card-neon">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.features?.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-neon-primary flex-shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card className="card-neon">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-neon-secondary">Project Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground">Client</label>
                    <p className="text-foreground font-medium">{project.client}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Duration</label>
                    <p className="text-foreground font-medium">{project.duration}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Budget Range</label>
                    <p className="text-foreground font-medium">{project.budget}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Tools Used</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tools.map(tool => (
                        <Badge key={tool} variant="outline" className="text-xs">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="card-neon">
              <CardContent className="p-6 text-center">
                <h3 className="text-lg font-semibold mb-4 text-neon-secondary">Interested in Similar Work?</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Let's discuss how I can help bring your vision to life with a similar approach.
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

        {/* Image Gallery */}
        <Card className="card-neon mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-neon-secondary">Project Gallery</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {project.gallery?.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`${project.title} ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get in touch to discuss how I can help you create something amazing. Every project begins with understanding your unique vision and requirements.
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
              Get Started Today
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/')}
            >
              View More Projects
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
