import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-woman.jpg";
import moleculeImage from "@/assets/healthy-aging-active.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/4 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-lavender/10 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-20 sm:pt-24 md:pt-36 pb-12 md:pb-16 w-full">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-wide mb-6 sm:mb-8"
          style={{ fontFamily: '"Great Vibes", cursive' }}
        >
          Wellness, Longevity & Lifestyle Optimization.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-5 md:mb-6 text-foreground">
              Optimize Your Health.{" "}
              <span className="text-gradient-gold italic">Elevate Your Life.</span>
            </h1>

            <p className="text-foreground/60 font-body text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-lg">
              Personalized wellness solutions focused on energy, longevity, hormonal wellness,
              lifestyle optimization, laboratory services, and integrative health education.
            </p>

            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/community"
                  className="bg-gradient-gold text-primary-foreground px-6 sm:px-8 py-4 sm:py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold text-center"
                >
                  Join Community
                </Link>
                <Link
                  to="/booking"
                  className="border border-primary/40 text-primary px-6 sm:px-8 py-4 sm:py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:bg-primary/10 transition-colors text-center"
                >
                  Book Consultation
                </Link>
              </div>
              <Link
                to="/services"
                className="text-primary hover:text-gold-light font-body text-xs tracking-[0.2em] uppercase border-b border-primary/40 hover:border-primary pb-1 transition-colors self-start mt-2"
              >
                Explore Services →
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden glow-lavender">
              <img
                src={heroImage}
                alt="Confident woman embracing whole-body wellness and longevity"
                className="w-full h-auto aspect-[3/4] sm:aspect-[4/3] object-cover object-top rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div className="mt-4 rounded-2xl overflow-hidden glow-gold">
              <img
                src={moleculeImage}
                alt="Vibrant woman walking outdoors — healthy aging and active longevity"
                className="w-full h-auto aspect-[16/9] object-cover rounded-2xl opacity-80"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
