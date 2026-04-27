import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
  "12 minutos por dia — em casa, sem equipamento",
  "Queima gordura abdominal e de pós-parto",
  "Sem contar caloria, sem passar fome",
  "Feito para o metabolismo e hormônios femininos",
  "Resultado visível nas primeiras 2 semanas",
];

export function FeaturesSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            O que você vai{" "}
            <span className="gradient-text italic">conquistar</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {benefits.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 bg-white rounded-2xl px-6 py-4 border border-primary/5 shadow-sm">
              <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 shadow-sm">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-medium text-foreground/90">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
