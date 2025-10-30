import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 pt-24">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
              MD MAHADI HASAN
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-2">
              宾山 (Hān Shān)
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary mb-6">
              AI-Driven Automation. Intelligent Research. Building the Future.
            </p>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Zoho CRM Automation Expert | AI & XAI Researcher | MSc Computer Science Student at Nanjing Normal University
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <div className="max-w-4xl mx-auto bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Actively Seeking Research Opportunities (2026+)
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">▪</span>
                  <span>AI-driven Software Engineering: Efficiency, Shortcomings and Security Risk</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">▪</span>
                  <span>Serverless and Cloud Computing: FaaS and BaaS for Energy Efficient Development</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">▪</span>
                  <span>Multilevel Agentic AI Integration for Business Automation</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">▪</span>
                  <span>Human-AI Interaction</span>
                </div>
                <div className="flex items-start gap-2 sm:col-span-2">
                  <span className="text-primary mt-0.5">▪</span>
                  <span>Implementation of AI in Education for Development of Rural Areas</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center mb-12"
          >
            <Button size="lg" className="gap-2" data-testid="button-download-cv">
              <Download className="h-5 w-5" />
              Download CV
            </Button>
            <Button size="lg" variant="outline" className="gap-2" onClick={scrollToContact} data-testid="button-contact">
              Contact Me
              <ArrowRight className="h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex gap-6 justify-center items-center"
          >
            <a
              href="https://linkedin.com/in/mahadihanshan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-linkedin"
            >
              <Linkedin className="h-7 w-7" />
            </a>
            <a
              href="https://github.com/mahadihasan-han"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-github"
            >
              <Github className="h-7 w-7" />
            </a>
            <a
              href="mailto:mahadi.hanshan@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-email"
            >
              <Mail className="h-7 w-7" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
