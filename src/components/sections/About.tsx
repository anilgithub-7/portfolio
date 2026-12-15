
import { Check } from "lucide-react";

const About = () => {
  const skills = {
    technical: [
      "Python", "FastAPI", "Django", "SQLAlchemy",
      "LLM agents & tool calling", "MCP", "RAG & hybrid retrieval",
      "Agent safety & guardrails", "Quantisation (GGUF, GPTQ)",
      "PostgreSQL", "Redis", "WebSockets", "gRPC",
      "pytest", "Docker", "React", "TypeScript"
    ],
    soft: [
      "Problem Solving", "Teamwork", "Clear Communication",
      "Adaptability", "Time Management" 
    ]
  };

  return (
    <section id="about" className="section bg-muted/50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-4">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold mb-4">Professional Summary</h3>
            <p className="mb-6 text-foreground/80 text-lg">
              I'm an AI engineer building agent, retrieval and backend systems that
              run on hardware that actually exists. Since 2020 I've worked across
              backend development and, more recently, applied LLM engineering.
            </p>
            <p className="mb-6 text-foreground/80 text-lg">
              The thread through my work is putting controls where a model cannot
              argue with them: authorisation enforced in SQL rather than in a system
              prompt, answers checked mechanically against the sources they cite, and
              safety classifiers that fail closed rather than open.
            </p>
            <p className="text-foreground/80 text-lg">
              I care about the numbers being measured rather than estimated, and about
              being able to name what is wrong with my own projects. Most of what I
              build runs locally, on a laptop with no CUDA — which is a constraint
              that tends to produce better engineering than a big GPU does.
            </p>
          </div>

          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold mb-4">Skills & Expertise</h3>
            
            <div className="mb-6">
              <h4 className="text-xl font-semibold mb-3">Technical Skills</h4>
              <div className="flex flex-wrap gap-2">
                {skills.technical.map((skill) => (
                  <div 
                    key={skill}
                    className="tech-badge bg-background shadow-sm hover:shadow-md hover:bg-background/80 transition-all"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-3">Soft Skills</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {skills.soft.map((skill) => (
                  <div 
                    key={skill}
                    className="flex items-center gap-2"
                  >
                    <Check className="text-primary h-5 w-5" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
