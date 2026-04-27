import { motion } from "framer-motion";
import { Check } from "lucide-react";

const benefits = [
  { text: "A calça que você guardou volta a fechar em até 2 semanas", tag: "resultado visível" },
  { text: "Gordura abdominal e de pós-parto reduz progressivamente", tag: "foco na barriga" },
  { text: "12 min por dia, em casa, sem precisar de academia ou equipamento", tag: "sem desculpa" },
  { text: "Você come de verdade. Nada de contar caloria ou passar fome de novo", tag: "sem sofrimento" },
  { text: "As pessoas ao seu redor vão perguntar o que você está fazendo", tag: "resultado que aparece" },
];

export function FeaturesSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            O que muda no seu corpo
            <br />
            <span className="gradient-text italic">nos próximos 45 dias</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {benefits.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 border border-primary/5 shadow-sm">
              <div className="w-7 h-7 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 shadow-sm">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-base font-medium text-foreground/90">{item.text}</span>
              </div>
              <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-full border border-primary/10 whitespace-nowrap hidden sm:block">
                {item.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
