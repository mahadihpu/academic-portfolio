import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Science in Computer Science and Technology",
    institution: "Nanjing Normal University",
    period: "2025 – 2028",
    location: "Nanjing, China",
    details: "School Scholarship recipient for academic excellence",
    highlight: true
  },
  {
    degree: "Bachelor of Science in Computer Science and Technology",
    institution: "Henan Polytechnic University",
    period: "2017 – 2021",
    location: "Henan, China",
    details: "CGPA: 3.23/4.00",
    highlight: false
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Chattogram College",
    period: "2015 – 2017",
    location: "Chattogram, Bangladesh",
    details: "Science Group",
    highlight: false
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Govt. Muslim High School",
    period: "2013 – 2015",
    location: "Chattogram, Bangladesh",
    details: "Science Group",
    highlight: false
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Education</h2>
          
          <div className="max-w-4xl mx-auto grid gap-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`p-6 ${edu.highlight ? 'border-primary/50' : ''} hover-elevate`} data-testid={`card-education-${index}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${edu.highlight ? 'bg-primary/10' : 'bg-muted'}`}>
                      {edu.highlight ? (
                        <Award className="h-6 w-6 text-primary" />
                      ) : (
                        <GraduationCap className="h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-xl font-semibold" data-testid={`text-education-degree-${index}`}>
                            {edu.degree}
                          </h3>
                          <p className="text-primary font-medium">{edu.institution}</p>
                        </div>
                        <Badge variant="outline" className="w-fit">
                          {edu.period}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{edu.location}</p>
                      <p className="text-sm font-medium text-foreground">{edu.details}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
