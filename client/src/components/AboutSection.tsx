import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import profileImage from "@assets/generated_images/Professional_academic_portrait_3ddd558f.png";

const skills = [
  "React", "Next.js", "Python", "TypeScript", "Node.js",
  "Zoho CRM", "Deluge", "MongoDB", "MySQL", "REST API",
  "TailwindCSS", "Firebase", "Git", "AI/ML", "XAI"
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">About Me</h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="flex justify-center">
              <img
                src={profileImage}
                alt="MD MAHADI HASAN"
                className="rounded-2xl w-full max-w-md shadow-xl"
                data-testid="img-profile"
              />
            </div>

            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-foreground">
                I am a Master's student in Computer Science and Technology at <strong>Nanjing Normal University</strong>, 
                where I was awarded a <strong>School Scholarship</strong> for academic excellence. My research focuses on 
                the intersection of Artificial Intelligence, Explainable AI (XAI), and their applications in business and 
                agricultural sectors.
              </p>
              
              <p className="text-lg leading-relaxed text-foreground">
                With over <strong>4 years of experience</strong> in Zoho CRM automation and software development, 
                I specialize in building scalable business solutions, automating workflows, and leveraging AI to 
                optimize operations. I am passionate about balancing technological advancement with ethical considerations 
                and sustainable practices.
              </p>

              <div>
                <h3 className="text-xl font-semibold mb-4">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm px-3 py-1.5" data-testid={`badge-skill-${index}`}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
