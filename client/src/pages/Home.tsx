import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const projects = [
    {
      title: "Quick Math App Backend",
      description:
        "Developed RESTful APIs using Python FastAPI with comprehensive DevOps operations including CI/CD, containerization, deployment, and monitoring.",
      technologies: ["Python", "FastAPI", "Docker", "CI/CD"],
      link: "https://play.google.com/store/apps/details?id=quickmath.aimathsolver.photo.math.homeworkhelper.scan.solve&pcampaignid=web_share",
    },
    {
      title: "AI Transcribe App",
      description:
        "AI-powered transcription backend using Django REST Framework for online meetings, lectures, and documentaries with optimized scalability and end-to-end DevOps management.",
      technologies: ["Python", "Django REST", "AI", "Speech-to-Text"],
      link: "https://play.google.com/store/apps/details?id=com.ai.speechtotext.aitranscriber.voicetotext&pcampaignid=web_share",
    },
    {
      title: "AI Chat Keyboard: Smart Typing",
      description:
        "FastAPI backend with grammar correction, AI message replies, and multilingual translation. Managed cloud deployment, monitoring, and performance tuning.",
      technologies: ["Python", "FastAPI", "NLP", "Translation"],
      link: "https://play.google.com/store/apps/details?id=com.aichat.keyboardai.chat.translate.grammarcheck.keyboard.chatbot&pcampaignid=web_share",
    },
    {
      title: "OfferLanded - Job Search Platform",
      description:
        "All-in-one job preparation suite with AI Resume Builder, Resume Optimizer, AI Copilot Chatbot, and Mock Interviewer using OpenAI and Gemini LLMs deployed on cloud platforms.",
      technologies: ["Python", "LLMs", "OpenAI", "Gemini"],
      link: "https://offerlanded.com/",
    },
    {
      title: "SOAPsuds - Medical Documentation Platform",
      description:
        "Django REST Framework backend for medical documentation with Nova-2 transcription, OpenAI GPT note generation, RAG pipeline for medical codes, deployed on GCP Kubernetes with SOC2 + HIPAA compliance.",
      technologies: ["Django", "GCP", "Kubernetes", "HIPAA", "RAG"],
      link: "https://soapsuds.io/",
    },
    {
      title: "NoteIQ - Transcription & Meeting Assistant",
      description:
        "Django REST backend for voice transcription and AI chatbot with Nova-2/GPT integration. Features action item generation, question suggestions, and conversational queries. Deployed on GCP Cloud Run with PostgreSQL optimization.",
      technologies: ["Django", "GCP", "PostgreSQL", "Nova-2", "GPT"],
      link: "https://play.google.com/store/apps/details?id=com.NoteIQ.Transcribe.voice.notes&hl=en",
    },
    {
      title: "Skin App - Facial Scan & Skincare Platform",
      description:
        "Real-time facial analysis using OpenCV and ML models for age, acne, wrinkles detection. Personalized skincare routines with LLM-powered conversational assistant. Deployed on GCP with GPU inference and autoscaling.",
      technologies: ["Python", "FastAPI", "OpenCV", "GCP", "LLMs"],
      link: "#",
    },
  ];

  const skills = {
    "Cloud Platforms": [
      "AWS",
      "Azure",
      "GCP",
    ],
    "IaC & Automation": [
      "Terraform",
      "Ansible",
    ],
    "CI/CD": [
      "Jenkins",
      "GitLab CI/CD",
      "GitHub Actions",
      "Bitbucket Pipelines",
      "iOS CI/CD",
    ],
    "Containerization & Orchestration": [
      "Docker",
      "Kubernetes",
    ],
    "Cloud Architecture": [
      "High Availability",
      "Load Balancing",
      "VPC",
      "API Gateway",
      "Serverless (AWS Lambda, Azure Functions)",
    ],
    "Monitoring & Logging": [
      "Prometheus",
      "Grafana",
      "ELK Stack",
      "CloudWatch",
      "Azure Monitor",
    ],
    "Backend Development": [
      "Python",
      "Django REST Framework",
      "FastAPI",
    ],
    "LLMs & AI Tools": [
      "OpenAI GPT",
      "Gemini",
      "Nova-2",
      "LangChain",
      "RAG Pipelines",
    ],
    "NLP & Chatbots": [
      "Conversational AI",
      "Multilingual Bots",
      "Retrieval-Augmented Generation",
    ],
    "AI Applications": [
      "Speech-to-Text",
      "Text-to-Image",
      "Medical Documentation",
      "Resume & Cover Letter Generation",
    ],
    "Automation": [
      "Selenium",
      "Playwright",
    ],
    "Databases": [
      "PostgreSQL",
      "MongoDB",
      "Firebase",
      "BigQuery",
      "Snowflake",
    ],
    "Security & Cost Optimization": [
      "IAM & Network Segmentation",
      "SOC2 Compliance",
      "FinOps & Cost Optimization",
    ],
  };

  const certifications = [
    {
      title: "Certified Kubernetes Administrator (CKA)",
      issuer: "Linux Foundation",
      year: "2023",
      badge: "🏆",
    },
    {
      title: "AWS Certified Solutions Architect - Professional",
      issuer: "Amazon Web Services",
      year: "2023",
      badge: "☁️",
    },
    {
      title: "HashiCorp Certified: Terraform Associate",
      issuer: "HashiCorp",
      year: "2022",
      badge: "🏗️",
    },
    {
      title: "Docker Certified Associate",
      issuer: "Docker",
      year: "2022",
      badge: "🐳",
    },
    {
      title: "Google Cloud Professional Cloud Architect",
      issuer: "Google Cloud",
      year: "2023",
      badge: "☁️",
    },
    {
      title: "AI & Machine Learning Fundamentals",
      issuer: "Coursera",
      year: "2024",
      badge: "🤖",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-700">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Usama Hamad
          </div>
          <div className="hidden md:flex gap-8">
            {[
              { label: "Home", id: "home" },
              { label: "About", id: "about" },
              { label: "Skills", id: "skills" },
              { label: "Certifications", id: "certifications" },
              { label: "Automation", id: "automation" },
              { label: "Projects", id: "projects" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors ${
                  activeSection === item.id
                    ? "text-blue-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-20 px-4"
      >
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 p-1">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-5xl">
                👨‍💻
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Usama Hamad
          </h1>
          <p className="text-2xl md:text-3xl text-slate-300 mb-8">
            DevOps Engineer & AI Developer | Python Specialist
          </p>
          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
            Building scalable infrastructure and intelligent AI solutions with a focus on automation, security, and operational excellence.
          </p>
          <div className="flex gap-4 justify-center mb-12 flex-wrap">
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
            >
              View My Work
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className="border-slate-500 text-white hover:bg-slate-800 px-8 py-3 text-lg"
            >
              Get In Touch
            </Button>
          </div>
          <div className="animate-bounce">
            <ChevronDown className="mx-auto w-8 h-8 text-blue-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-800/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                I'm a passionate DevOps engineer and AI developer with expertise in designing,
                deploying, and maintaining cloud infrastructure, as well as integrating
                AI solutions into production systems. With several years of experience in the field,
                I've worked on complex distributed systems and helped organizations achieve operational
                excellence through automation, best practices, and intelligent automation.
              </p>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                My focus is on creating robust, scalable, and secure
                infrastructure solutions that enable teams to deliver software
                faster and more reliably. I'm passionate about continuous
                improvement and staying updated with the latest DevOps and AI trends
                and technologies.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                When I'm not working on infrastructure or AI projects, you can find me
                exploring new technologies, contributing to open-source
                projects, or sharing knowledge with the community.
              </p>
            </div>
            <div className="space-y-4">
              <Card className="bg-slate-700 border-slate-600 p-6">
                <h3 className="text-xl font-semibold text-blue-400 mb-2">
                  Expertise
                </h3>
                <p className="text-slate-300">DevOps & Cloud Infrastructure + AI/ML Development</p>
              </Card>
              <Card className="bg-slate-700 border-slate-600 p-6">
                <h3 className="text-xl font-semibold text-blue-400 mb-2">
                  Primary Language
                </h3>
                <p className="text-slate-300">
                  Python for Backend & AI Applications
                </p>
              </Card>
              <Card className="bg-slate-700 border-slate-600 p-6">
                <h3 className="text-xl font-semibold text-blue-400 mb-2">
                  Focus
                </h3>
                <p className="text-slate-300">
                  Automation, Security, Scalability, AI Integration & Cost Optimization
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <Card key={category} className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-blue-400 mb-4">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="text-slate-300 flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 bg-slate-800/50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Professional Certifications
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <Card
                key={cert.title}
                className="bg-slate-700 border-slate-600 p-6 hover:border-cyan-400 transition-colors flex flex-col"
              >
                <div className="text-4xl mb-4">{cert.badge}</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {cert.title}
                </h3>
                <p className="text-blue-400 text-sm mb-2">{cert.issuer}</p>
                <p className="text-slate-400 text-sm mt-auto">
                  Earned: {cert.year}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Automation Expert Section */}
      <section id="automation" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            AI Automation Expert
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-slate-800 border-slate-700 p-8 hover:border-blue-400 transition-colors">
              <h3 className="text-2xl font-semibold text-blue-400 mb-4">🤖 n8n Workflow Automation</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Expert in designing and implementing complex n8n workflows for enterprise automation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Integration with 100+ APIs and services (Slack, Teams, Google Workspace, Salesforce, HubSpot)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Custom node development and webhook management for real-time data processing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Error handling, retry logic, and workflow optimization for production reliability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Self-hosted n8n deployment on Docker, Kubernetes, and cloud platforms</span>
                </li>
              </ul>
            </Card>
            <Card className="bg-slate-800 border-slate-700 p-8 hover:border-blue-400 transition-colors">
              <h3 className="text-2xl font-semibold text-blue-400 mb-4">🧠 OpenAI Agent Development</h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Building intelligent AI agents using OpenAI GPT-4, GPT-4 Turbo, and latest models</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Function calling and tool use for autonomous task execution and decision making</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Multi-step reasoning, memory management, and context preservation in conversations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Integration with n8n for workflow automation powered by AI decision-making</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">•</span>
                  <span>Cost optimization, rate limiting, and prompt engineering for efficient API usage</span>
                </li>
              </ul>
            </Card>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="bg-slate-700 border-slate-600 p-6">
              <h4 className="text-lg font-semibold text-cyan-400 mb-3">Use Cases Implemented</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>✓ Customer support automation</li>
                <li>✓ Lead qualification & nurturing</li>
                <li>✓ Document processing & extraction</li>
                <li>✓ Email & message automation</li>
                <li>✓ Data enrichment & validation</li>
              </ul>
            </Card>
            <Card className="bg-slate-700 border-slate-600 p-6">
              <h4 className="text-lg font-semibold text-cyan-400 mb-3">Integration Expertise</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>✓ Slack & Microsoft Teams</li>
                <li>✓ Email systems (Gmail, Outlook)</li>
                <li>✓ CRM platforms (Salesforce, HubSpot)</li>
                <li>✓ Databases (PostgreSQL, MongoDB)</li>
                <li>✓ Cloud storage (AWS S3, Google Drive)</li>
              </ul>
            </Card>
            <Card className="bg-slate-700 border-slate-600 p-6">
              <h4 className="text-lg font-semibold text-cyan-400 mb-3">Deployment & Scaling</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>✓ Self-hosted n8n instances</li>
                <li>✓ Docker containerization</li>
                <li>✓ Kubernetes orchestration</li>
                <li>✓ CI/CD pipeline integration</li>
                <li>✓ Monitoring & alerting setup</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-800/50">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card
                key={project.title}
                className="bg-slate-700 border-slate-600 p-6 hover:border-blue-400 transition-colors group"
              >
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-600 text-cyan-400 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-cyan-400 transition-colors"
                >
                  View Project <ExternalLink className="w-4 h-4" />
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-slate-300 text-lg mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and
            opportunities. Feel free to reach out if you'd like to discuss
            DevOps, AI/ML, cloud infrastructure, or anything else!
          </p>
          <div className="flex gap-6 justify-center mb-12 flex-wrap">
            <a
              href="mailto:usama@example.com"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <Mail className="w-5 h-5" />
              Email Me
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8 px-4">
        <div className="container mx-auto text-center text-slate-400">
          <p>
            © 2024 Usama Hamad. All rights reserved. Built with React &
            Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
