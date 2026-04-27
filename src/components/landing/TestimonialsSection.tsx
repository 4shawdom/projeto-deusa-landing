import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    initials: "MC",
    name: "Mariana C.",
    age: "34 anos",
    text: "3 anos tentando emagrecer. Academia, shake, dieta do ovo, jejum. Nada. Achei que meu corpo tinha travado de vez. Em 6 semanas com o Reset, perdi 9kg. A barriga que não saía de jeito nenhum sumiu. Minhas roupas voltaram a servir. Minha autoestima voltou.",
    result: "−9kg em 6 semanas",
  },
  {
    initials: "JS",
    name: "Juliana S.",
    age: "29 anos",
    text: "Depois da gravidez eu não me reconhecia mais. Comia pouco, caminhava todo dia — e não perdia nada. O protocolo pós-parto mudou tudo. Em 45 dias entrei na calça que estava guardada há 2 anos. Chorei quando fechou.",
    result: "Voltou ao corpo pós-parto",
  },
  {
    initials: "RF",
    name: "Renata F.",
    age: "41 anos",
    text: "Achei que com 40 anos era impossível emagrecer. Que era genética, hormônio, menopausa. Descobri que era travamento metabólico. Segui o protocolo por 45 dias e perdi 11kg. Me sinto mais disposta do que quando tinha 30.",
    result: "−11kg aos 41 anos",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-4">Resultados reais</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
            Mulheres que estavam{" "}
            <span className="gradient-text italic">exatamente onde você está.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-primary/5 shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-6 italic font-body">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-primary/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold uppercase">{t.initials}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.age}</p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
                  {t.result}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
