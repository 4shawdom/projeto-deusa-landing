import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { initials: "MC", name: "Mariana C., 34 anos", text: "Tentei emagrecer por 3 anos. Em 6 semanas com o Reset, perdi 9kg e a barriga sumiu.", result: "−9kg em 6 semanas" },
  { initials: "JS", name: "Juliana S., 29 anos", text: "Depois da gravidez nada funcionava. Em 45 dias entrei na calça que estava guardada há 2 anos.", result: "Volta pós-parto" },
  { initials: "RF", name: "Renata F., 41 anos", text: "Achei que com 40 anos era impossível. Perdi 11kg e me sinto mais disposta do que aos 30.", result: "−11kg aos 41 anos" },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Mulheres que{" "}
            <span className="gradient-text italic">destravaram</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-primary/5 shadow-sm">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />)}
              </div>
              <p className="text-foreground/80 italic mb-4 text-sm leading-relaxed">"{t.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{t.initials}</span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{t.name}</span>
                </div>
                <span className="text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">{t.result}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
