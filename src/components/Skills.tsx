import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 82 },
      { name: "C++", level: 78 },
    ],
  },
  {
    category: "AI Frameworks & Tools",
    skills: [
      { name: "SBERT", level: 88 },
      { name: "GPT-4o", level: 85 },
      { name: "OCR", level: 80 },
      { name: "AI pipelines", level: 78 },
    ],
  },
  {
    category: "Web",
    skills: [
      { name: "Socket.io", level: 80 },
      { name: "JWT Authentication", level: 82 },
      { name: "Responsive UI", level: 90 },
      { name: "Modern Web APIs", level: 88 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", level: 84 },
      { name: "MySQL", level: 80 },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "Docker", level: 78 },
      { name: "Git", level: 90 },
      { name: "GitHub", level: 90 },
      { name: "CI/CD", level: 76 },
    ],
  },
  {
    category: "Core CS",
    skills: [
      { name: "DSA", level: 88 },
      { name: "OOP", level: 86 },
      { name: "DBMS", level: 82 },
    ],
  },
];

const Skills = () => (
  <section id="skills" className="py-24 px-6">
    <div className="container mx-auto max-w-4xl">
      <SectionHeading icon={Code2} title="Skills" />

      <div className="grid md:grid-cols-2 gap-6">
        {skillCategories.map((cat, catIdx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: catIdx * 0.08 }}
            className="card-glass rounded-xl p-6"
          >
            <h3 className="text-sm font-mono text-primary mb-4 uppercase tracking-wider">
              {cat.category}
            </h3>
            <div className="space-y-3">
              {cat.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{skill.name}</span>
                    <span className="text-muted-foreground font-mono text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="h-full rounded-full bg-primary/80"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
