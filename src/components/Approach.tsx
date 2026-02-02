import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const principles = [
  "Human-centered design",
  "Clinical advisory and ethics",
  "Privacy-preserving AI",
  "Transparent evaluation",
  "Inclusive & accessible experiences",
];

const approachImages = [
  {
    title: "Prototype exploration and model evaluations",
    gradient: "from-primary/40 to-kensho-cyan/40",
  },
  {
    title: "Research-driven intervention design",
    gradient: "from-kensho-cyan/40 to-primary/30",
  },
  {
    title: "Stakeholder feedback integration",
    gradient: "from-primary/30 to-kensho-cyan/50",
  },
  {
    title: "Continuous improvement cycles",
    gradient: "from-kensho-cyan/30 to-primary/40",
  },
];

const Approach = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.5, 1], ["-30px", "0px", "30px"]);
  const rightX = useTransform(scrollYProgress, [0, 0.5, 1], ["30px", "0px", "-30px"]);

  return (
    <section id="approach" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text */}
          <motion.div
            style={{ x: leftX }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 lg:p-10"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Our approach
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We combine rigorous research with practical delivery to ensure our
              AI supports mental well-being without compromising trust.
            </p>
            <div className="space-y-4">
              {principles.map((principle, index) => (
                <motion.div
                  key={principle}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">
                    {principle}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Grid of Images */}
          <motion.div
            style={{ x: rightX }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {approachImages.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass-card overflow-hidden group"
              >
                <div
                  className={`h-32 bg-gradient-to-br ${item.gradient} group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="p-4">
                  <p className="text-sm text-muted-foreground leading-snug">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
