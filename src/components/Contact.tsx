import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section id="contact" className="py-16 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          style={{ scale }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12 bg-gradient-to-r from-secondary/80 to-card/80"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
                Ready to collaborate?
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Let's build responsible AI solutions that promote mental
                well-being for your stakeholders.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="heroOutline"
                size="lg"
                onClick={() => window.location.href = "mailto:hello@kenshotech.com"}
              >
                Email us
              </Button>
              <Button
                variant="hero"
                size="lg"
                onClick={() => window.open("https://calendly.com", "_blank")}
              >
                Book a call
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
