import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// TODO: Replace with actual Sanity CMS data
const blogPosts = [
  {
    title: "Understanding Explainable AI: A Beginner's Guide",
    excerpt: "Explore the fundamentals of Explainable AI (XAI) and why it matters in modern machine learning applications. Learn how SHAP values help us understand model decisions.",
    date: "2025-01-15",
    readTime: "5 min read",
    category: "AI/ML",
    slug: "understanding-explainable-ai"
  },
  {
    title: "Building Scalable CRM Solutions with Zoho",
    excerpt: "A comprehensive guide to designing and implementing enterprise-level CRM systems using Zoho's platform. Includes best practices for workflow automation and Deluge scripting.",
    date: "2025-01-10",
    readTime: "8 min read",
    category: "CRM",
    slug: "building-scalable-crm-solutions"
  },
  {
    title: "The Future of AI in Agricultural Markets",
    excerpt: "How machine learning and predictive analytics are transforming agricultural commodity price forecasting in South Asia. Insights from my latest research.",
    date: "2025-01-05",
    readTime: "6 min read",
    category: "Research",
    slug: "ai-in-agricultural-markets"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">Blog</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Insights on AI, CRM automation, and software development
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col hover-elevate" data-testid={`card-blog-${index}`}>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 line-clamp-2" data-testid={`text-blog-title-${index}`}>
                      {post.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" className="w-full justify-between group" data-testid={`button-blog-read-${index}`}>
                      Read Article
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" data-testid="button-view-all-posts">
              View All Posts
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
