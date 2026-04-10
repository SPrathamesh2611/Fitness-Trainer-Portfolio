import { motion } from "framer-motion";
import { Target, Shield, Flame } from "lucide-react";
import aboutBg from "@/assets/about-bg.jpg";

const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

const stats = [
  { icon: Target, label: "Precision Training", desc: "Every rep counts" },
  { icon: Shield, label: "Self-Defense", desc: "Kickboxing mastery" },
  { icon: Flame, label: "Transformation", desc: "Real results" },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={aboutBg}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/90" />
      </div>

      <div className="relative container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
        >
          <p className="font-display text-primary text-sm tracking-widest uppercase mb-2">About</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-foreground">
            Meet Swapnil
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              Swapnil is a dedicated Gym Trainer, Fitness Coach, and Kickboxing Trainer with years of experience transforming bodies and building discipline. His training approach combines functional fitness, strength conditioning, and combat sports to deliver real, measurable results.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              Whether you want to lose weight, build a strong and aesthetic physique, or learn kickboxing for fitness and self-defense — Swapnil creates personalized programs that push you beyond limits. Training available at home, gym, or any preferred location.
            </p>
            <p className="text-foreground font-semibold text-lg">
              His mission: make you stronger, healthier, and more confident.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: 0.4 }}
            className="space-y-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-4 p-6 border border-border bg-card/80 backdrop-blur-sm hover:border-primary transition-colors"
              >
                <stat.icon className="text-primary mt-1 shrink-0" size={24} />
                <div>
                  <h3 className="font-display text-xl uppercase tracking-tight text-foreground">{stat.label}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
