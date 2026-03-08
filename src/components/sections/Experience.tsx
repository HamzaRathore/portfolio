import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Building, Award, MapPin, ExternalLink } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "MERN Stack Developer",
      company: "ivttechnologies.com",
      companyUrl: "https://ivttechnologies.com/",
      period: "July 2025 – Present",
      location: "Lahore, Pakistan",
      type: "Full-time",
      description: "Working on multiple MERN stack projects, including dashboards and admin panels. Developing full-stack features using React.js, Node.js, Express.js, and MongoDB.",
      achievements: [
        "Built scalable APIs and implemented authentication systems",
        "Optimized application performance and reduced load times",
        "Collaborated with backend and design teams on complex features",
        "Delivered multiple client projects ahead of schedule"
      ],
      skills: ["JavaScript","TypeScript","React.js","Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Python", "Web Scraping", "Tailwind CSS","Git"],
      current: true
    },
    {
      id: 2,
      title: "MERN Stack Intern",
      company: "ivttechnologies.com",
      companyUrl: "https://ivttechnologies.com/",
      period: "May 2025 – July 2025",
      location: "Lahore, Pakistan",
      type: "Internship",
      description: "Completed internship focused on MERN stack development. Gained hands-on experience in developing full-stack applications with reusable components.",
      achievements: [
        "Built reusable React components for multiple projects",
        "Implemented backend logic with Node.js and Express",
        "Connected frontend to MongoDB using REST APIs",
        "Participated in code reviews and agile development"
      ],
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Git"],
      current: false
    },
    {
      id: 3,
      title: "Front-end Developer",
      company: "RSFSoft.com",
      companyUrl: "https://www.rsfsoft.com/",
      period: "Feb 2025 – April 2025",
      location: "Lahore, Pakistan",
      type: "Full-time",
      description: "Developed responsive web applications with HTML, CSS, and JavaScript. Designed UI components and built interactive pages with React.",
      achievements: [
        "Developed 10+ responsive web applications",
        "Enhanced UI functionality using Tailwind CSS",
        "Debugged and optimized code for better performance",
      ],
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"],
      current: false
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Software Engineering (BSSE)",
      institution: "University of Central Punjab, Lahore",
      period: "Aug 2020 - Aug 2024",
      status: "Completed",
      description: "Comprehensive IT program focusing on software development, web technologies, databases, and modern programming practices.",
      highlights: [
        "Specialized in Web Development",
        "Led multiple team projects",
        "Active member of coding community"
      ]
    },
    {
      degree: "ICS",
      institution: "Punjab Group of Colleges, Lahore",
      period: "2018 - 2020",
      status: "Completed",
      description: "Pre-engineering track with focus on mathematics, physics, and problem-solving fundamentals.",
      highlights: [
        "Strong foundation in mathematics",
        "Problem-solving excellence",
        "Leadership in group projects"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-surface">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-neon-primary">Experience</span> & Education
          </h2>
          <div className="w-24 h-1 bg-gradient-neon-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building expertise through hands-on development experience and continuous learning
          </p>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <div className="flex items-center mb-12">
            <Building className="h-8 w-8 text-primary mr-4" />
            <h3 className="text-3xl font-bold">Professional Experience</h3>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={exp.id} 
                className="card-neon overflow-hidden"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <h4 className="text-2xl font-bold text-neon-primary">{exp.title}</h4>
                        {exp.current && (
                          <Badge variant="secondary" className="bg-gradient-neon-secondary animate-pulse-glow">
                            Current
                          </Badge>
                        )}
                        <Badge variant="outline" className="border-accent text-accent">
                          {exp.type}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <a 
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-lg font-semibold text-secondary hover:text-primary transition-colors"
                        >
                          <Building className="h-5 w-5 mr-2" />
                          {exp.company}
                          <ExternalLink className="h-4 w-4 ml-2" />
                        </a>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-muted-foreground">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            {exp.period}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-foreground/80 mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h5 className="font-semibold mb-4 flex items-center">
                        <Award className="h-5 w-5 mr-2 text-primary" />
                        Key Achievements
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <li 
                            key={achievementIndex}
                            className="flex items-start text-sm text-foreground/80"
                          >
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-4 flex items-center">
                        <Users className="h-5 w-5 mr-2 text-secondary" />
                        Technologies Used
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex} 
                            variant="outline" 
                            className="text-xs border-secondary/50 text-secondary hover:border-secondary transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center mb-12">
            <Award className="h-8 w-8 text-secondary mr-4" />
            <h3 className="text-3xl font-bold">Education</h3>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card 
                key={edu.degree} 
                className="card-neon"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                      <div className="flex items-center gap-4 mb-4">
                        <h4 className="text-2xl font-bold text-neon-secondary">{edu.degree}</h4>
                        <Badge 
                          variant='outline'
                        >
                          {edu.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-lg font-semibold text-primary">
                          <Building className="h-5 w-5 mr-2" />
                          {edu.institution}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="h-4 w-4 mr-2" />
                          {edu.period}
                        </div>
                      </div>

                      <p className="text-foreground/80 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-4 text-accent">Academic Highlights</h5>
                      <ul className="space-y-3">
                        {edu.highlights.map((highlight, highlightIndex) => (
                          <li 
                            key={highlightIndex}
                            className="flex items-start text-sm text-foreground/80"
                          >
                            <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline Visual */}
        <div className="mt-16">
          <Card className="card-neon p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Professional Timeline</h3>
            <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-12">
              <div className="text-center">
                <div className="w-4 h-4 bg-gradient-neon-primary rounded-full mx-auto mb-2"></div>
                <div className="text-sm font-semibold">2020</div>
                <div className="text-xs text-muted-foreground">Started BSSE</div>
              </div>
              <div className="hidden md:block w-12 h-px bg-gradient-neon-primary"></div>
              <div className="text-center">
                <div className="w-4 h-4 bg-gradient-neon-secondary rounded-full mx-auto mb-2"></div>
                <div className="text-sm font-semibold">2022</div>
                <div className="text-xs text-muted-foreground">Frontend Developer</div>
              </div>
              <div className="hidden md:block w-12 h-px bg-gradient-neon-primary"></div>
              <div className="text-center">
                <div className="w-4 h-4 bg-gradient-neon-primary rounded-full mx-auto mb-2"></div>
                <div className="text-sm font-semibold">2024</div>
                <div className="text-xs text-muted-foreground">Graduated & MERN Intern</div>
              </div>
              <div className="hidden md:block w-12 h-px bg-gradient-neon-primary"></div>
              <div className="text-center">
                <div className="w-4 h-4 bg-gradient-neon-secondary rounded-full mx-auto mb-2 animate-pulse-glow"></div>
                <div className="text-sm font-semibold">2025</div>
                <div className="text-xs text-muted-foreground">MERN Developer</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;