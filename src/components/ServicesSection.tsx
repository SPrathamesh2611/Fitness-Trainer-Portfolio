import { motion } from "framer-motion";
import { Dumbbell, TrendingDown, Layers, Swords, Home, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import servicesBg from "@/assets/services-bg.jpg";

const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

const services = [
  {
    icon: Dumbbell,
    title: "Personal Fitness Training",
    desc: "Customized workout plans tailored to your goals, body type, and fitness level. One-on-one attention for maximum results.",
    originalPrice: "₹1,999",
    finalPrice: "₹999",
    unit: "per 1 hour session",
    discount: "50% OFF",
    tag: "Offline",
  },
  {
    icon: TrendingDown,
    title: "Weight Loss Transformation",
    desc: "Structured fat-loss programs combining cardio, strength training, and nutrition guidance to strip body fat effectively.",
    originalPrice: "₹1,999",
    finalPrice: "₹999",
    unit: "per 1 hour session",
    discount: "50% OFF",
    tag: "Offline",
  },
  {
    icon: Layers,
    title: "Muscle Building Program",
    desc: "Hypertrophy-focused training to build lean muscle mass, improve symmetry, and sculpt an aesthetic physique.",
    originalPrice: "₹1,999",
    finalPrice: "₹999",
    unit: "per 1 hour session",
    discount: "50% OFF",
    tag: "Offline",
  },
  {
    icon: Swords,
    title: "Kickboxing Training",
    desc: "Elite striking techniques for fitness, conditioning, and self-defense. Build power, speed, and mental toughness.",
    originalPrice: "₹1,999",
    finalPrice: "₹999",
    unit: "per 1 hour session",
    discount: "50% OFF",
    tag: "Offline",
  },
  {
    icon: Home,
    title: "Home Personal Training",
    desc: "Full personal training sessions at your home or preferred location. No gym required — just commitment.",
    originalPrice: "₹1,999",
    finalPrice: "₹999",
    unit: "per 1 hour session",
    discount: "50% OFF",
    tag: "Offline",
  },
  {
    icon: Wifi,
    title: "Online Coaching",
    desc: "Complete online training with personalized workout plans, video guidance, nutrition support, and regular check-ins.",
    originalPrice: "₹1,399",
    finalPrice: "₹699",
    unit: "per session",
    discount: "50% OFF",
    tag: "Online",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={servicesBg}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-background/92" />
      </div>

      <div className="relative container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
        >
          <p className="font-display text-primary text-sm tracking-widest uppercase mb-2">Services</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-foreground">
            What We Offer
          </h2>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.1 }}
          className="mt-8 p-6 border-l-4 border-primary bg-primary/10 backdrop-blur-sm"
        >
          <p className="text-foreground text-base md:text-lg font-medium leading-relaxed">
            We provide personalized training based on your fitness goals, along with complete online guidance and nutrition support for both offline and online training programs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...transition, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative border border-border bg-card/80 backdrop-blur-sm p-6 flex flex-col hover:border-primary hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.15)] transition-all duration-300"
            >
              {/* Discount badge */}
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground font-bold text-xs px-3 py-1 rounded-sm">
                {service.discount}
              </div>

              {/* Tag */}
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                {service.tag}
              </span>

              <service.icon className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={28} />

              <h3 className="font-display text-xl uppercase tracking-tight text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mt-2 flex-1">{service.desc}</p>

              {/* Pricing */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-baseline gap-3">
                  <span className="text-muted-foreground line-through text-sm">{service.originalPrice}</span>
                  <span className="font-display text-3xl text-primary">{service.finalPrice}</span>
                </div>
                <p className="text-muted-foreground text-xs mt-1">{service.unit}</p>
              </div>

              <Button variant="impact" className="w-full mt-4" asChild>
                <a href="#booking">Book Now</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
