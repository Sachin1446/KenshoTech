import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FlaskConical, Cog, GraduationCap, TrendingUp } from "lucide-react";

const services = [
  {
    icon: FlaskConical,
    title: "Research & Prototyping",
    description:
      "Rapid experiments and feasibility studies with real-world constraints.",
  },
  {
    icon: Cog,
    title: "Product Engineering",
    description:
      "End-to-end delivery of ethical AI products and platforms.",
  },
  {
    icon: GraduationCap,
    title: "Training & Enablement",
    description:
      "Workshops for leaders, clinicians, and teams to adopt AI safely.",
  },
  {
    icon: TrendingUp,
    title: "Impact Measurement",
    description:
      "Outcome tracking and continuous improvement frameworks.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);

  return (
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      <motion.div style={{ y }} className="absolute inset-0 accent-glow opacity-20" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            What we offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Partnerships designed for measurable impact and lasting change.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <service.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
