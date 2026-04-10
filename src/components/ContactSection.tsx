import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await supabase.functions.invoke('send-enquiry', {
        body: { ...form, type: 'contact' },
      });

      const waText = encodeURIComponent(`Hi Swapnil! I'm ${form.name}.\n\n${form.message}\n\nReply to: ${form.email}`);
      window.location.href = `https://wa.me/919967719968?text=${waText}`;

      toast.success("Enquiry sent! You're being redirected to WhatsApp.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try WhatsApp directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputBase = "w-full bg-card/80 backdrop-blur-sm border border-border text-foreground placeholder:text-muted-foreground p-4 focus:border-primary focus:outline-none transition-all duration-300 font-body text-sm rounded-sm hover:border-muted-foreground/50";

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-card/50 via-background to-card/30" />

      <div className="relative container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={transition}
        >
          <p className="font-display text-primary text-sm tracking-widest uppercase mb-2">Contact</p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-foreground">
            Get in Touch
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 mt-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: 0.1 }}
            className="space-y-8"
          >
            {[
              { icon: Phone, title: "Phone", content: <a href="tel:+919967719968" className="text-muted-foreground text-sm mt-1 hover:text-primary transition-colors">+91 99677 19968</a> },
              { icon: Mail, title: "Email", content: <a href="mailto:trainwithswapnilr@gmail.com" className="text-muted-foreground text-sm mt-1 hover:text-primary transition-colors">trainwithswapnilr@gmail.com</a> },
              { icon: MapPin, title: "Location", content: <p className="text-muted-foreground text-sm mt-1">Mumbai, Maharashtra — Available for training across the city</p> },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.2 }}
                className="flex items-start gap-4 group"
              >
                <item.icon className="text-primary mt-1 shrink-0 group-hover:scale-110 transition-transform duration-300" size={20} />
                <div>
                  <h3 className="font-display text-lg uppercase text-foreground">{item.title}</h3>
                  {item.content}
                </div>
              </motion.div>
            ))}

            <Button variant="impact" size="xl" className="w-full" asChild>
              <a href="https://wa.me/919967719968" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </Button>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...transition, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name *" required className={inputBase} />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email Address *" required type="email" className={inputBase} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message *" required rows={4} className={inputBase + " resize-none"} />
            <Button variant="impact" size="xl" type="submit" className="w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
