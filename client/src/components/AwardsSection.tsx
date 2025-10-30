import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award as AwardIcon, Medal } from "lucide-react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import icanChinaCert from "@assets/cert_ican_china_finals.jpg";
import icanProvincialCert from "@assets/cert_ican_provincial.jpg";
import sanHaoCert from "@assets/cert_san_hao_xuesheng.jpg";
import essayCert from "@assets/cert_essay_competition.jpg";
import universityCert from "@assets/cert_university_acknowledgement.jpg";
import hultPrizeCert from "@assets/cert_hult_prize.png";
import musicCert from "@assets/cert_music_competition.jpg";
import ambassadorCert from "@assets/cert_shabash_fakibaj.jpg";

const awards = [
  {
    title: "2nd Place – iCAN China National Finals",
    year: "2018",
    issuer: "iCAN International Innovation Alliance",
    description: "Secured 2nd place in the national finals of China's prestigious innovation competition",
    icon: Trophy,
    certificate: icanChinaCert
  },
  {
    title: "1st Place – iCAN Henan Provincial",
    year: "2018",
    issuer: "iCAN Henan Provincial Competition",
    description: "Won 1st place in the Henan Provincial round of iCAN innovation competition",
    icon: Medal,
    certificate: icanProvincialCert
  },
  {
    title: "San Hao Xue Sheng (三好学生)",
    year: "2017",
    issuer: "Henan Polytechnic University",
    description: "Recognized as an excellent student for outstanding academic and moral performance",
    icon: AwardIcon,
    certificate: sanHaoCert
  },
  {
    title: "3rd Place – English Essay Contest",
    year: "2019",
    issuer: "Henan Polytechnic University",
    description: "Awarded 3rd place in the university-wide English essay writing competition",
    icon: AwardIcon,
    certificate: essayCert
  },
  {
    title: "China Collegiate Programming Contest",
    year: "2019",
    issuer: "CCPC",
    description: "Participated in the China Collegiate Programming Contest, demonstrating algorithmic problem-solving skills",
    icon: Trophy,
    certificate: universityCert
  },
  {
    title: "Hult Prize – Organizing Committee Member",
    year: "2020",
    issuer: "Hult Prize at Henan Polytechnic University",
    description: "Served as organizing committee member for the Hult Prize competition at university level",
    icon: AwardIcon,
    certificate: hultPrizeCert
  },
  {
    title: "2nd Place – Music Competition",
    year: "2018",
    issuer: "Henan Polytechnic University",
    description: "Awarded 2nd place in the university-wide international student music competition",
    icon: Medal,
    certificate: musicCert
  },
  {
    title: "Campus Ambassador Certificate",
    year: "2020-2021",
    issuer: "Shabash Fakibaj LLC",
    description: "Recognized for exceptional contributions as Campus Ambassador from September 2020 to January 2021",
    icon: AwardIcon,
    certificate: ambassadorCert
  }
];

export default function AwardsSection() {
  return (
    <section id="awards" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Awards & Certifications</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {awards.map((award, index) => {
              const Icon = award.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card 
                        className="p-6 cursor-pointer hover-elevate h-full flex flex-col"
                        data-testid={`card-award-${index}`}
                      >
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {award.year}
                          </Badge>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-2" data-testid={`text-award-title-${index}`}>
                          {award.title}
                        </h3>
                        
                        <p className="text-sm text-muted-foreground">
                          {award.issuer}
                        </p>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid={`dialog-award-${index}`}>
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-3">
                          <Icon className="h-6 w-6 text-primary" />
                          {award.title}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        {award.certificate && (
                          <div className="rounded-lg overflow-hidden border border-border">
                            <img 
                              src={award.certificate} 
                              alt={`${award.title} certificate`}
                              className="w-full h-auto"
                            />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">Issued by</p>
                          <p className="font-medium">{award.issuer}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">Year</p>
                          <p className="font-medium">{award.year}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">Description</p>
                          <p className="text-sm leading-relaxed">{award.description}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
