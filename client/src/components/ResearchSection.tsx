import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import aiResearchImage from "@assets/generated_images/AI_across_professions_research_1bb713f2.png";
import churnImage from "@assets/generated_images/Customer_churn_prediction_analytics_f2e85e40.png";
import agricultureImage from "@assets/generated_images/Agricultural_market_price_prediction_a9343403.png";

const research = [
  {
    title: "Impact of AI across Professions: Balancing Technological Advancements with Ethical, Employment and Operational Challenges",
    venue: "Global Energy Interconnection",
    status: "Under Review",
    role: "Lead Author",
    expectedPublication: "December 2025",
    image: aiResearchImage,
    abstract: "The rapid advancement of artificial intelligence (AI) has profoundly transformed diverse professional sectors, driving innovation and efficiency across industries such as healthcare, education, finance, and law. Despite the significant technological benefits, these advancements also introduce complex ethical, employment, and operational challenges that necessitate careful evaluation and management.",
    keywords: ["Artificial Intelligence", "Ethical Challenges", "Workforce Transformation", "Operational Integration", "Sectoral Analysis", "Responsible AI"]
  },
  {
    title: "Explainable AI (XAI) Driven Neural–Machine Learning Ensemble for Business Customer Attrition Prediction",
    venue: "28th International Conference on Computer and Information Technology (ICCIT 2025)",
    status: "Submitted",
    role: "Co-Author",
    expectedPublication: "December 2025",
    image: churnImage,
    abstract: "Customer churn prediction is a critical challenge in the telecommunications industry, where retaining subscribers is far more cost-effective than acquiring new ones. This paper introduces a stacked ensemble framework that integrates tree-based learners with a neural network meta-learner to achieve competitive accuracy while providing interpretability through SHAP analysis.",
    keywords: ["Explainable AI", "XAI", "Customer Churn", "Machine Learning", "Neural Networks", "SHAP", "Telecommunications"]
  },
  {
    title: "Explainable AI-Driven Machine Learning for Predictive Analytics in Agricultural Markets: Forecasting Commodity Price Trends",
    venue: "5th International Conference on Electrical, Computer & Telecommunication Engineering (ICECTE 2026)",
    status: "Submitted",
    role: "Co-Author",
    expectedPublication: "January 2026",
    image: agricultureImage,
    abstract: "Agricultural price fluctuations create significant challenges for farmers and policymakers, making accurate price forecasting vital for agro-economic stability. This study introduces an Explainable Artificial Intelligence (XAI)-driven Random Forest model for forecasting weekly modal prices of agricultural commodities in Bangladesh and India.",
    keywords: ["XAI", "Agricultural Economics", "Price Forecasting", "Random Forest", "SHAP", "Predictive Analytics", "Bangladesh", "India"]
  }
];

export default function ResearchSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="research" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">Research & Publications</h2>
          <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            My research focuses on Artificial Intelligence, Explainable AI (XAI), and their applications in business and agricultural sectors
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {research.map((paper, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full flex flex-col hover-elevate" data-testid={`card-research-${index}`}>
                  <div className="relative">
                    <img
                      src={paper.image}
                      alt={paper.title}
                      className="w-full aspect-video object-cover"
                      data-testid={`img-research-${index}`}
                    />
                    <Badge 
                      className="absolute top-4 right-4"
                      variant={paper.status === "Under Review" ? "default" : "secondary"}
                    >
                      {paper.status}
                    </Badge>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold mb-3 line-clamp-2" data-testid={`text-research-title-${index}`}>
                      {paper.title}
                    </h3>
                    
                    <p className="text-sm text-primary font-medium mb-2">{paper.venue}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="text-xs">
                        {paper.role}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{paper.expectedPublication}</span>
                    </div>
                    
                    <p className={`text-sm text-muted-foreground mb-4 ${expandedIndex === index ? '' : 'line-clamp-3'}`}>
                      {paper.abstract}
                    </p>
                    
                    {paper.abstract.length > 150 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                        className="mb-4 -ml-2"
                        data-testid={`button-expand-${index}`}
                      >
                        {expandedIndex === index ? (
                          <>
                            <ChevronUp className="h-4 w-4 mr-1" />
                            Show less
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-4 w-4 mr-1" />
                            Read more
                          </>
                        )}
                      </Button>
                    )}
                    
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {paper.keywords.slice(0, 4).map((keyword, i) => (
                        <Badge key={i} variant="secondary" className="text-xs px-2 py-0.5">
                          {keyword}
                        </Badge>
                      ))}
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
