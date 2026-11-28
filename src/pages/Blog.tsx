import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import { blogPosts } from "@/data/blogPosts";
import { ArrowRight } from "lucide-react";
import JoinCommunityModal from "@/components/JoinCommunityModal";

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageBackBar fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Insights" }]} />
      <section className="pt-6 sm:pt-8 pb-16 sm:pb-20 px-5 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10 md:mb-14"
          >
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Blog</p>
            <h1 className="font-display text-2xl sm:text-3xl md:text-5xl text-foreground mb-4">
              Insights & <span className="text-gradient-gold italic">Education</span>
            </h1>
            <p className="text-foreground/50 font-body text-sm sm:text-base max-w-md mx-auto leading-relaxed">
              Expert insights on integrative wellness, laboratory testing, hormones, nutrition, and longevity — written by the CelluRae team.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-sm p-6 sm:p-8 text-center mb-10 sm:mb-14 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-lavender/5 blur-[80px]" />
            <div className="relative z-10">
              <h3 className="font-display text-lg sm:text-xl text-foreground mb-3">
                Join the CELLURAE <span className="text-gradient-gold italic">Weight Loss Community</span>
              </h3>
              <p className="text-foreground/50 font-body text-sm max-w-lg mx-auto leading-relaxed mb-4">
                Looking for guidance, structure, and real support on your weight loss journey? Join our private community designed to help you stay consistent, motivated, and on track.
              </p>
              <p className="text-foreground/30 font-body text-[10px] tracking-[0.3em] uppercase mb-4">
                Private · Structured · Supportive
              </p>
              <JoinCommunityModal>
                {(open) => (
                  <button
                    onClick={open}
                    className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-8 py-3 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold"
                  >
                    Join the Community <ArrowRight size={14} />
                  </button>
                )}
              </JoinCommunityModal>
            </div>
          </motion.div>

          <div className="space-y-4 sm:space-y-6">
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={`/blog/${post.id}`}
                  className="group block bg-card border border-border/30 rounded-2xl p-5 sm:p-6 hover:border-primary/30 transition-all"
                >
                  <div className="flex flex-wrap gap-2 sm:gap-3 mb-3">
                    <span className="text-primary font-body text-[10px] sm:text-xs tracking-widest uppercase">{post.category}</span>
                    <span className="text-foreground/30">·</span>
                    <span className="text-foreground/40 font-body text-[10px] sm:text-xs">{post.date}</span>
                    <span className="text-foreground/30">·</span>
                    <span className="text-foreground/40 font-body text-[10px] sm:text-xs">{post.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-primary font-body text-xs tracking-widest uppercase group-hover:gap-3 transition-all">
                    Read Article <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <ContactFooter />
    </div>
  );
};

export default Blog;
