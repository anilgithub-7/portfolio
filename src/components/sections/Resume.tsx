
import { Download, Building, GraduationCap, Briefcase } from "lucide-react";

const Resume = () => {
  // Kept in step with Anil_Thapa_CV.pdf. If one changes, change both --
  // a portfolio and a CV that disagree about dates read as dishonesty.
  const resumeData = {
    experience: [
      {
        title: "AI Engineer",
        company: "Sarthi Technology",
        period: "Oct 2026 - Present",
        responsibilities: [
          "Building the AI layer of sarthiiai.com, an education platform carrying a learner from enrolment through to employment as one tracked progression",
          "Generating personalised learning roadmaps and syllabi from a student's goals and prior background",
          "Automated assessment across multiple-choice and coding exercises, with AI evaluation of submissions",
          "Matching learners to live job openings from their final assessment score and completed track",
        ],
      },
      {
        title: "AI Engineer",
        company: "Innovate Nepal Group",
        period: "Jan 2024 - Jun 2026",
        responsibilities: [
          "Built and deployed NLP models for sentiment analysis and named-entity recognition, integrated into Django applications",
          "Built an MCP server exposing internal tools to LLM agents, with tool calling orchestrated through LangChain",
          "Built real-time data pipelines on WebSockets and Redis, and an AI assistant with conversation memory",
          "Worked with data scientists on feature selection and evaluation for predictive models over large historical datasets",
        ],
      },
      {
        title: "Backend Developer",
        company: "Routine of Nepal Banda (RONB)",
        period: "Nov 2021 - Dec 2022",
        responsibilities: [
          "Built REST APIs for data exchange between services in a distributed environment",
          "Integrated third-party APIs into web platforms and built the clients consuming them",
          "Tuned SQL queries and data transport for throughput",
        ],
      },
      {
        title: "Software Development Intern",
        company: "NepaFlourish Technology",
        period: "Dec 2020 - Mar 2021",
        responsibilities: [
          "Internal tools and web systems, with full-stack and IoT integration work",
        ],
      },
    ],
    education: [
      {
        degree: "B.E. Electronics and Communication Engineering",
        institution: "Kathford International College of Engineering, Lalitpur",
        period: "Graduated Apr 2022",
        details: "",
      },
    ],
  };

  return (
    <section id="resume" className="section bg-muted/50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-4">Resume</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-foreground/70 text-lg mb-6">
            My professional journey and qualifications
          </p>
          <a
            href="/resume.pdf"
            download
            className="btn-primary flex items-center gap-2 mx-auto"
          >
            <Download size={20} />
            Download Resume
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="text-primary" size={24} />
                <h3 className="text-2xl font-bold">Work Experience</h3>
              </div>
              
              <div className="space-y-6">
                {resumeData.experience.map((job, index) => (
                  <div key={index} className="bg-card p-6 rounded-lg shadow-sm border border-border">
                    <h4 className="text-xl font-bold mb-1">{job.title}</h4>
                    <div className="flex items-center gap-2 mb-3 text-foreground/70">
                      <Building size={16} />
                      <span>{job.company}</span>
                      <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                        {job.period}
                      </span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-foreground/80">
                      {job.responsibilities.map((responsibility, i) => (
                        <li key={i}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-primary" size={24} />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              
              <div className="space-y-4">
                {resumeData.education.map((edu, index) => (
                  <div key={index} className="bg-card p-4 rounded-lg shadow-sm border border-border">
                    <h4 className="text-lg font-bold">{edu.degree}</h4>
                    <p className="text-foreground/70">{edu.institution}</p>
                    <div className="text-sm text-foreground/60 mt-1 flex justify-between">
                      <span>{edu.period}</span>
                    </div>
                    <p className="mt-2 text-foreground/80">{edu.details}</p>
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

export default Resume;
