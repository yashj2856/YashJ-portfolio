import { motion } from "framer-motion";
import { FolderOpen, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "AcadAssist",
    subtitle: "AI Academic Assistant",
    tech: ["Python", "FAISS", "SBERT", "RAG", "GPT-4o", "Vector Search"],
    features: [
      "Designed an AI-powered Retrieval-Augmented Generation system to answer university-related queries on academic regulations, course curriculum, credit structures, and institutional policies using verified PDF documents.",
      "Implemented document processing using PDFPlumber, text chunking, SBERT embeddings, and FAISS for efficient semantic retrieval from official university documents.",
      "Integrated GPT-4o to generate source-cited responses while reducing hallucinations and improving answer reliability.",
    ],
  },
  {
    title: "AI Onboarding Agent",
    subtitle: "Multi-Agent Workflow Automation Platform",
    tech: ["Grok LLM API", "Google Workspace APIs", "OAuth2", "Docker", "Node.js"],
    features: [
      "Built a multi-agent AI system that converts natural-language onboarding requests into automated workflows using four coordinated agents for parsing, document management, scheduling, and communication.",
      "Integrated Groq LLM API for AI-powered functionality, along with a YAML-based rules engine to enable configurable onboarding workflows without code changes.",
      "Integrated Google Workspace APIs including Gmail, Calendar, Drive, and Sheets using OAuth2 authentication and Dockerized deployment.",
    ],
  },
  {
    title: "DeepGrade AI",
    subtitle: "Intelligent Answer Evaluation Platform",
    tech: ["FastAPI", "OCR", "SBERT", "AI Evaluation", "REST APIs"],
    features: [
      "Engineered an AI-powered answer evaluation platform leveraging OCR and Mistral AI to automate semantic grading of handwritten and typed answer sheets.",
      "Developed a responsive interface and integrated FastAPI REST endpoints for document upload, AI evaluation, and result visualization.",
      "Implemented an OCR flow for text extraction and preprocessing, achieving good evaluation accuracy on sample answer sheets while generating automated feedback.",
    ],
  },
];

const Projects = () => (
  <section id="projects" className="py-24 px-6">
    <div className="container mx-auto max-w-4xl">
      <SectionHeading icon={FolderOpen} title="Projects" />

      <div className="grid gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="card-glass rounded-xl p-8 group hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm">{project.subtitle}</p>
              </div>
              <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors mt-1" />
            </div>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <span key={t} className="text-xs font-mono bg-primary/10 text-primary px-2.5 py-1 rounded-md">
                  {t}
                </span>
              ))}
            </div>

            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.map((f) => (
                <li key={f} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
