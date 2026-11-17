import { motion } from "framer-motion";
import { Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const leadershipItems = [
  {
    title: "Head of Creatives",
    organization: "SPARK Committee, SPIT",
    period: "",
    items: [
      "Led a cross-functional creative team in designing promotional content and marketing materials for major college events.",
      "Coordinated event campaigns across teams, increasing student engagement and participation through organized planning and execution.",
    ],
  },
  {
    title: "Teaching Assistant",
    organization: "Department of Computer Science, SPIT",
    period: "",
    items: [
      "Assisted faculty in conducting laboratory sessions for junior students, providing technical guidance.",
      "Maintained student attendance and evaluated laboratory work throughout the semester.",
    ],
  },
];

const Leadership = () => (
  <section id="leadership" className="py-24 px-6">
    <div className="container mx-auto max-w-4xl">
      <SectionHeading icon={Users} title="Positions of Responsibility" />

      <div className="space-y-6">
        {leadershipItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card-glass rounded-xl p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-primary font-mono text-sm">{item.organization}</p>
              </div>
              {item.period && (
                <span className="text-xs font-mono text-muted-foreground mt-1 sm:mt-0">{item.period}</span>
              )}
            </div>
            <ul className="space-y-2">
              {item.items.map((bullet) => (
                <li key={bullet} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Leadership;
