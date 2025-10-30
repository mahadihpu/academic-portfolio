import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Code2, Layout, Database, Wrench, Zap, Sparkles } from "lucide-react";

const skillCategories = [
  {
    category: "Programming Languages",
    icon: Code2,
    skills: ["C", "Python", "JavaScript", "TypeScript", "Deluge"]
  },
  {
    category: "Frontend Development",
    icon: Layout,
    skills: ["React", "Next.js", "TailwindCSS", "Material UI", "HTML/CSS", "Responsive Design"]
  },
  {
    category: "AI-Driven Tooling",
    icon: Sparkles,
    skills: ["Cursor", "Trae", "Replit", "n8n", "Loveable"]
  },
  {
    category: "Zoho Platform",
    icon: Zap,
    skills: ["Zoho CRM", "Deluge Scripting", "Zoho Widgets", "Zoho Flow", "Zoho Projects", "Workflow Automation"]
  },
  {
    category: "Backend & APIs",
    icon: Database,
    skills: ["Node.js", "Express.js", "REST API", "Firebase", "Serverless Architecture"]
  },
  {
    category: "Database",
    icon: Database,
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Database Design"]
  },
  {
    category: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "ClickUp", "Heroku", "Netlify", "Vercel", "VS Code"]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Technical Skills</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full" data-testid={`card-skill-category-${index}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">{category.category}</h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <Badge 
                          key={i} 
                          variant="secondary" 
                          className="text-sm px-3 py-1.5"
                          data-testid={`badge-skill-${index}-${i}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
