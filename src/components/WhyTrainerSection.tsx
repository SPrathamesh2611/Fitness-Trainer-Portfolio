import { motion } from "framer-motion";
import { ClipboardList, Rocket, ShieldCheck, Flame, Apple, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import whyBg from "@/assets/why-trainer-bg.jpg";

const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

const benefits = [
  {
    icon: ClipboardList,
    title: "Personalized Workout Plan",
    desc: "Every body is different. Get a workout plan designed specifically for your goals, whether it's weight loss, muscle gain, or overall fitness.",
  },
  {
    icon: Rocket,
    title: "Faster Results",
    desc: "With expert guidance and structured training, you achieve results much faster compared to working out on your own.",
  },
  {
    icon: ShieldCheck,
    title: "Proper Technique & Injury Prevention",
    desc: "Learn the correct form for every exercise and reduce the risk of injuries while training.",
  },
  {
    icon: Flame,
    title: "Motivation & Discipline",
    desc: "Stay consistent with regular sessions, expert support, and motivation that pushes you beyond your limits.",
  },
  {
    icon: Apple,
    title: "Nutrition & Lifestyle Guidance",
    desc: "Get complete guidance on diet, nutrition, and lifestyle to support your fitness journey and maximize results.",
  },
  {
    icon: MapPin,
    title: "Flexible Training Options",
    desc: "Train at your convenience — at home, gym, outdoor, or even online sessions based on your schedule.",
  },
];

const WhyTrainerSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={whyBg} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/92" />
      </div>

      <div className="relative container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="font-display text-primary text-sm tracking-widest uppercase mb-2">Why Choose Us</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-foreground">
            Why You Need a Personal Trainer
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
            Getting fit is not just about working hard — it's about working smart. A personal trainer helps you stay on track, avoid mistakes, and achieve faster results with the right guidance.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...transition, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group p-6 border border-border bg-card/60 backdrop-blur-sm hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center border border-primary/30 bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <benefit.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-xl uppercase tracking-tight text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Highlight + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="border-l-4 border-primary bg-card/60 backdrop-blur-sm p-6 md:p-8 max-w-3xl mx-auto mb-8">
            <p className="text-foreground font-semibold text-base md:text-lg leading-relaxed">
              We provide personalized training along with complete guidance and nutrition support for both offline and online sessions.
            </p>
          </div>

          <Button variant="impact" size="xl" asChild>
            <a href="#booking">Start Your Fitness Journey Today 🚀</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyTrainerSection;
