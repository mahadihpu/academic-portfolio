import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Information Technology Business Solutions Manager",
    company: "Henan Weiya Trading",
    period: "Sep 2025 – Present",
    location: "Henan, China",
    description: [
      "Leading IT infrastructure and business solutions implementation",
      "Managing cross-functional technology projects and vendor relationships",
      "Optimizing business processes through automation and digital transformation",
      "Implementing CRM and enterprise resource planning systems"
    ]
  },
  {
    title: "Junior Project Manager",
    company: "Insta Web Works",
    period: "Aug 2022 – Present",
    location: "Remote",
    description: [
      "Managing multiple web development and CRM integration projects",
      "Coordinating with international clients and development teams",
      "Ensuring project delivery within timeline and budget constraints",
      "Implementing agile methodologies and best practices"
    ]
  },
  {
    title: "Trainee IT Solutions Architect",
    company: "Boosted CRM",
    period: "Oct 2022 – Mar 2024",
    location: "Remote",
    description: [
      "Designed and implemented Zoho CRM solutions for enterprise clients",
      "Created custom workflows and automation using Deluge scripting",
      "Provided technical consultation on CRM architecture and integration",
      "Developed training materials and conducted client workshops"
    ]
  },
  {
    title: "Software Engineer",
    company: "Insta Web Works",
    period: "Nov 2021 – Aug 2025",
    location: "Remote",
    description: [
      "Developed full-stack web applications using React, Node.js, and MongoDB",
      "Implemented RESTful APIs and integrated third-party services",
      "Built responsive user interfaces with modern JavaScript frameworks",
      "Collaborated with design and QA teams for product delivery"
    ]
  },
  {
    title: "Junior Software Engineer (Intern)",
    company: "Insta Web Works",
    period: "Jul 2021 – Oct 2021",
    location: "Remote",
    description: [
      "Assisted in frontend development using React and TailwindCSS",
      "Participated in code reviews and learned software development best practices",
      "Contributed to documentation and testing processes"
    ]
  },
  {
    title: "English Teacher",
    company: "Henan Polytechnic University",
    period: "Oct 2017 – Jul 2019",
    location: "Henan, China",
    description: [
      "Taught English language courses to undergraduate students",
      "Developed curriculum and assessment materials",
      "Mentored students in academic and professional development",
      "Facilitated cross-cultural communication and understanding"
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Experience</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border ml-6" />
              
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-16"
                  >
                    <div className="absolute left-0 top-2 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    
                    <Card className="p-6 hover-elevate" data-testid={`card-experience-${index}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-xl font-semibold" data-testid={`text-experience-title-${index}`}>
                            {exp.title}
                          </h3>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                        <Badge variant="outline" className="w-fit">
                          {exp.period}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>
                      <ul className="list-disc list-inside space-y-1.5 text-sm text-foreground">
                        {exp.description.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
