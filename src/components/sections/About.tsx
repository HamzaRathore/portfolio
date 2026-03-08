import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Code, Briefcase, Database, Brain, Layers } from "lucide-react";

const About = () => {
  const skills = [
    { name: "JavaScript", icon: Code, level: "Advanced" },
    { name: "TypeScript", icon: Code, level: "Intermediate" },
    { name: "Next.js", icon: Code, level: "Intermediate" },
    { name: "React.js", icon: Code, level: "Intermediate" },
    { name: "Node.js & Express.js", icon: Layers, level: "Intermediate" },
    { name: "MongoDB", icon: Database, level: "Intermediate" },
    { name: "Tailwind CSS", icon: Brain, level: "Advanced" },
    { name: "Python", icon: Brain, level: "Intermediate" },
    { name: "Web Scraping", icon: Brain, level: "Intermediate" },
    { name: "REST APIs & Integration", icon: Briefcase, level: "Advanced" },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 ">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16 px-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-neon-primary">About</span> Me
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-neon-primary mx-auto mb-6 sm:mb-8"></div>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Professional Full Stack Developer with 1.5 years of experience in designing, developing, 
            and deploying full-stack web applications that deliver seamless user experiences.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 sm:gap-12 md:grid-cols-2 items-start">
          {/* Bio Section */}
          <div className="space-y-8">
            <Card className="card-neon p-6 sm:p-8">
              <div className="flex items-center mb-4 sm:mb-6">
                <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-primary mr-3 sm:mr-4" />
                <h3 className="text-xl sm:text-2xl font-semibold text-neon-primary">
                  Education & Background
                </h3>
              </div>
              <div className="space-y-4 text-sm sm:text-base">
                <div className="border-l-4 border-primary pl-4 sm:pl-6">
                  <h4 className="font-semibold text-base sm:text-lg mb-1">Bachelor of Science in Software Engineering (BSSE)</h4>
                  <p className="text-accent mb-1">University of Central Punjab, Lahore</p>
                  <p className="text-muted-foreground">Aug 2020 - Aug 2024</p>
                </div>
                <div className="border-l-4 border-secondary pl-4 sm:pl-6">
                  <h4 className="font-semibold text-base sm:text-lg mb-1">ICS </h4>
                  <p className="text-accent mb-1">Punjab Group of Colleges, Lahore</p>
                  <p className="text-muted-foreground">2018 - 2020 </p>
                </div>
              </div>
            </Card>

            <Card className="card-neon p-6 sm:p-8">
              <div className="flex items-center mb-4 sm:mb-6">
                <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-secondary mr-3 sm:mr-4" />
                <h3 className="text-xl sm:text-2xl font-semibold text-neon-secondary">
                  Development Philosophy
                </h3>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-foreground/90 leading-relaxed">
                I believe in writing clean, maintainable code that delivers seamless user experiences. 
                My approach combines modern web technologies with scalable architecture, ensuring every 
                application is efficient, user-friendly, and built to last. I'm passionate about solving 
                complex problems and continuously learning new technologies to stay ahead in the fast-paced 
                world of web development.
              </p>
            </Card>
          </div>

          {/* Skills Section */}
          <div className="space-y-8">
            <Card className="card-neon p-6 sm:p-8">
              <div className="flex items-center mb-4 sm:mb-6">
                <Code className="h-6 w-6 sm:h-8 sm:w-8 text-accent mr-3 sm:mr-4" />
                <h3 className="text-xl sm:text-2xl font-semibold">Core Skills</h3>
              </div>
              <div className="grid gap-3 sm:gap-4">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-3 sm:p-4 rounded-lg bg-muted/50 hover:bg-muted/80 transition-colors"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 sm:mr-3" />
                        <span className="font-medium text-sm sm:text-base">{skill.name}</span>
                      </div>
                      <Badge variant="secondary" className="bg-gradient-neon-secondary text-xs sm:text-sm">
                        {skill.level}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="card-neon p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Specializations</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  "Full Stack Development",
                  "REST API Design",
                  "Database Design",
                  "Admin Panels",
                  "User Dashboards"
                ].map((spec, index) => (
                  <div
                    key={spec}
                    className="text-center p-3 sm:p-4 rounded-lg border border-primary/30 hover:border-primary/60 transition-colors hover:shadow-glow-cyan"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-neon-primary rounded-full mx-auto mb-1 sm:mb-2"></div>
                    <span className="text-xs sm:text-sm font-medium">{spec}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
