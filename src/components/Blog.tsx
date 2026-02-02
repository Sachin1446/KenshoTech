import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    category: "Well-being",
    date: "Jan 2026",
    title: "Designing AI for Psychological Safety",
    excerpt:
      "Principles for building systems that reduce harm, support resilience, and respect human autonomy.",
  },
  {
    category: "Research",
    date: "Dec 2025",
    title: "Evaluating Empathy in Conversational Agents",
    excerpt:
      "A practical framework for assessing empathic responses, escalation pathways, and cultural context.",
  },
  {
    category: "Analytics",
    date: "Nov 2025",
    title: "Privacy-Preserving Insights for Organizations",
    excerpt:
      "How to deliver team-level sentiment and burnout signals without exposing personal data.",
  },
];

const Blog = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  return (
    <section id="insights" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Insights & articles
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Perspectives at the intersection of AI and mental well-being.
          </p>
        </motion.div>

        <motion.div style={{ scale }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-6 group hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-muted-foreground">
                  {article.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {article.date}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                Read more
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
