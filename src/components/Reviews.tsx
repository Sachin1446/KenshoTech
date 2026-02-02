import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    rating: 5,
    quote:
      "Kenshotech helped us introduce AI support that respects clinical guardrails. Engagement rose while escalation pathways remained safe.",
    author: "Clinical Director",
    company: "WellCare",
  },
  {
    rating: 5,
    quote:
      "Their privacy-preserving analytics gave us team-level insights without compromising trust. It changed how we support burnout prevention.",
    author: "Head of People",
    company: "TechCo",
  },
  {
    rating: 5,
    quote:
      "The stakeholder platform streamlined coordination between counselors and teachers, leading to measurable outcomes.",
    author: "Program Lead",
    company: "EduReach",
  },
];

const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5]);

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      <motion.div style={{ opacity }} className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            What partners say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Independent feedback from clients and collaborators.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-kensho-gold text-kensho-gold"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="text-sm text-muted-foreground">
                {testimonial.author}, {testimonial.company}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Reviews;
