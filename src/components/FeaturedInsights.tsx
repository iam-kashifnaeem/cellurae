import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { blogPosts } from "@/data/blogPosts";
import { ArrowRight } from "lucide-react";

const FeaturedInsights = () => {
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="py-14 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 lg:px-20 relative">
      <div className="absolute inset-0 bg-section-champagne" />
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-lavender/5 blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Featured Insights</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
            Expert <span className="text-gradient-gold italic">Knowledge</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {featured.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={`/blog/${post.id}`}
                className="group block bg-secondary/50 border border-border/30 rounded-xl p-5 sm:p-6 hover:border-primary/30 transition-all h-full"
              >
                <span className="text-primary font-body text-[10px] tracking-widest uppercase">{post.category}</span>
                <h3 className="font-display text-base sm:text-lg text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-body text-xs tracking-widest uppercase group-hover:gap-3 transition-all">
                  Read <ArrowRight size={12} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 border border-primary/40 text-primary px-6 sm:px-8 py-3.5 text-xs font-body font-semibold tracking-widest uppercase rounded-sm hover:bg-primary/10 transition-all"
          >
            View All Articles <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedInsights;
