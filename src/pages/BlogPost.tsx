import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import BackNav from "@/components/BackNav";
import ContactFooter from "@/components/ContactFooter";
import { blogPosts } from "@/data/blogPosts";
import { ArrowLeft } from "lucide-react";
import DoctorConsultCTA from "@/components/DoctorConsultCTA";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <BackNav
            fallback="/blog"
            crumbs={[{ label: "Home", to: "/" }, { label: "Insights", to: "/blog" }, { label: post.title }]}
            className="mb-6 sm:mb-8"
          />

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
              <span className="text-primary font-body text-xs tracking-widest uppercase">{post.category}</span>
              <span className="text-foreground/30">·</span>
              <span className="text-foreground/40 font-body text-xs">{post.date}</span>
              <span className="text-foreground/30">·</span>
              <span className="text-foreground/40 font-body text-xs">{post.readTime}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-6 md:mb-8">
              {post.title}
            </h1>

            <div
              className="prose-cellurae"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-10 md:mt-14 pt-8 border-t border-border/30 rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-sm p-6 sm:p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[160px] h-[160px] rounded-full bg-lavender/5 blur-[80px]" />
              <div className="relative z-10">
                <p className="text-foreground/40 font-body text-xs tracking-[0.25em] uppercase mb-3">
                  Ready to take the next step?
                </p>
                <h3 className="font-display text-lg sm:text-xl text-foreground mb-3">
                  Join our private{" "}
                  <span className="text-gradient-gold italic">wellness community</span>
                </h3>
                <p className="text-foreground/50 font-body text-sm max-w-md mx-auto leading-relaxed mb-5">
                  Weekly live sessions, lifestyle protocols, and a complimentary 1:1 consultation —
                  all in one supportive space.
                </p>
                <a
                  href="/community"
                  className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground px-7 py-3 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold"
                >
                  Join &amp; Start Your Journey
                </a>
                <DoctorConsultCTA />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <ContactFooter />
    </div>
  );
};

export default BlogPost;
