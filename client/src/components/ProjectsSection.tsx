import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import ecommerceImage from "@assets/generated_images/E-commerce_platform_mockup_7a00fb31.png";
import crmImage from "@assets/generated_images/CRM_system_dashboard_db97527d.png";
import scraperImage from "@assets/generated_images/Google_scraping_tool_interface_dacca550.png";

const projects = [
  {
    title: "Weiya Trading E-commerce Platform",
    description: "Full-stack e-commerce website with payment gateway integration, featuring WordPress as headless CMS and Next.js frontend with serverless architecture. Includes product catalog, shopping cart, checkout system, and admin dashboard.",
    image: ecommerceImage,
    techStack: ["Next.js", "WordPress", "Serverless", "Payment Gateway", "Headless CMS", "React"],
    liveUrl: "https://www.weiyatrading.com/",
    features: [
      "Headless WordPress CMS integration",
      "Payment gateway integration",
      "Serverless deployment",
      "Responsive design"
    ]
  },
  {
    title: "Hanshan Trading Company CRM",
    description: "Custom CRM system built for Hanshan Trading Company to manage customer relationships, sales pipeline, and business operations. Features include contact management, deal tracking, reporting, and analytics.",
    image: crmImage,
    techStack: ["React", "Node.js", "MongoDB", "Express", "CRM", "Dashboard"],
    liveUrl: "https://hanshan-trading-company-crm.vercel.app/login",
    features: [
      "Customer relationship management",
      "Sales pipeline tracking",
      "Analytics dashboard",
      "Contact management"
    ]
  },
  {
    title: "Lead Spark - Google Scraper",
    description: "Intelligent lead generation tool that scrapes Google search results to find potential clients. Built for business development teams to automate prospect research and compile contact information efficiently.",
    image: scraperImage,
    techStack: ["Python", "Web Scraping", "API", "Data Processing", "Automation"],
    liveUrl: "https://lead-spark-mahadihanshan.replit.app/tools/google-scraping",
    features: [
      "Google search scraping",
      "Lead generation automation",
      "Data extraction",
      "Client prospecting"
    ]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">Featured Projects</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Showcasing my work in full-stack development, CRM systems, and business automation
          </p>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full flex flex-col hover-elevate" data-testid={`card-project-${index}`}>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                      data-testid={`img-project-${index}`}
                    />
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-semibold mb-3" data-testid={`text-project-title-${index}`}>
                      {project.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold mb-2">Key Features:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {project.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold mb-2">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-auto flex gap-3">
                      <Button asChild className="flex-1" data-testid={`button-project-live-${index}`}>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Live
                        </a>
                      </Button>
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
