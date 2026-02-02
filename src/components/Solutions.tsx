import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, BarChart3, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: Monitor,
    badge: "Healthcare & HR",
    title: "AI Care Assistants",
    description:
      "Empathetic conversational agents that triage and support users while escalating to professionals when needed.",
  },
  {
    icon: BarChart3,
    badge: "Organizations",
    title: "Insights & Analytics",
    description:
      "Privacy-first sentiment analysis and resilience metrics for teams without exposing personal data.",
  },
  {
    icon: Users,
    badge: "Clinicians & Leaders",
    title: "Stakeholder Platforms",
    description:
      "Tools for clinicians, leaders, and educators to coordinate support and measure impact.",
  },
  {
    icon: Globe,
    badge: "Communities",
    title: "Well-being Programs",
    description:
      "Evidence-based digital interventions tailored to cultural and community contexts.",
  },
];

const Solutions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="solutions" className="py-24 relative overflow-hidden" ref={ref}>
      <motion.div style={{ y }} className="absolute inset-0 accent-glow opacity-30" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Solutions for AI & Mental Well-being
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for stakeholders across healthcare, education, and the
            workplace.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col h-full group hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <solution.icon className="w-8 h-8 text-primary" />
                <span className="text-xs font-medium px-3 py-1 rounded-full border border-primary/30 text-primary bg-primary/10">
                  {solution.badge}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {solution.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-6 flex-grow">
                {solution.description}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="w-fit text-muted-foreground hover:text-foreground"
                onClick={scrollToContact}
              >
                Learn more
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
