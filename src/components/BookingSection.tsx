import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

const services = [
  "Personal Fitness Training",
  "Weight Loss Transformation",
  "Muscle Building Program",
  "Kickboxing Training",
  "Home Personal Training",
  "Online Coaching",
];

const locations = ["Home", "Gym", "Outdoor", "Online"];

const BookingSection = () => {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", service: "", location: "", date: "", time: "", message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await supabase.functions.invoke('send-enquiry', {
        body: { ...form, type: 'booking' },
      });

      const details = `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nLocation: ${form.location}\nDate: ${form.date}\nTime: ${form.time}`;
      const waText = encodeURIComponent(`Hi Swapnil! I'd like to book a session.\n\n${details}`);
      window.location.href = `https://wa.me/919967719968?text=${waText}`;

      toast.success("Booking sent! You're being redirected to WhatsApp.");
      setForm({ name: "", phone: "", email: "", service: "", location: "", date: "", time: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase = "w-full bg-card/80 backdrop-blur-sm border border-border text-foreground placeholder:text-muted-foreground p-4 focus:border-primary focus:outline-none transition-all duration-300 font-body text-sm rounded-sm hover:border-muted-foreground/50";

  return (
    <section id="booking" className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="relative container max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
        >
          <p className="font-display text-primary text-sm tracking-widest uppercase mb-2">Booking</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-foreground">
            Book a Session
          </h2>
          <p className="text-muted-foreground mt-4 text-base">
            Fill in the form below and we'll get back to you to confirm your session.
          </p>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.1 }}
          className="mt-8 p-5 border-l-4 border-primary bg-primary/10 backdrop-blur-sm"
        >
          <p className="text-foreground text-sm md:text-base font-medium leading-relaxed">
            We provide personalized training based on your fitness goals, along with complete online guidance and nutrition support for both offline and online training programs.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...transition, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name *" required className={inputBase} />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" required type="tel" className={inputBase} />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email Address" type="email" className={inputBase} />

          <select name="service" value={form.service} onChange={handleChange} required className={inputBase}>
            <option value="" disabled>Select Service *</option>
            {services.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select name="location" value={form.location} onChange={handleChange} required className={inputBase}>
            <option value="" disabled>Training Location *</option>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-4">
            <input name="date" value={form.date} onChange={handleChange} type="date" required className={inputBase} />
            <input name="time" value={form.time} onChange={handleChange} type="time" required className={inputBase} />
          </div>

          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Additional Message (optional)" rows={3} className={inputBase + " resize-none"} />

          <Button variant="impact" size="xl" type="submit" className="w-full mt-4" disabled={loading}>
            {loading ? "Submitting..." : "Submit Booking Request"}
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
