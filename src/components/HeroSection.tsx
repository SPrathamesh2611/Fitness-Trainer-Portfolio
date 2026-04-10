import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-svh flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Kickboxing trainer in action"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container pb-16 pt-32 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.2 }}
        >
          <p className="font-display text-primary text-lg md:text-xl tracking-widest uppercase mb-4">
            Gym Trainer · Fitness Coach · Kickboxing
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.4 }}
          className="font-display text-[12vw] md:text-[6vw] lg:text-[5vw] leading-[0.85] uppercase tracking-tighter text-foreground max-w-4xl"
        >
          Transform <br />
          Your Body <br />
          <span className="text-primary">With SWAPFIT99</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.6 }}
          className="mt-6 text-muted-foreground max-w-lg text-base md:text-lg leading-relaxed"
        >
          Build strength, lose weight, and master kickboxing with personalized training — at your home, gym, or anywhere you choose.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transition, delay: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <Button variant="impact" size="xl" asChild>
            <a href="#booking">Book a Session</a>
          </Button>
          <Button variant="outline" size="xl" className="border-border text-foreground hover:bg-secondary" asChild>
            <a href="#services">View Services</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
