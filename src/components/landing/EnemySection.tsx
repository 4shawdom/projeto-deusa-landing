import { motion } from "framer-motion";
import { X } from "lucide-react";

const lies = [
  { label: "Dieta restritiva", result: "metabolismo cai → corpo guarda gordura" },
  { label: "Treino exaustivo", result: "cortisol sobe → gordura abdominal aumenta" },
  { label: "Método genérico", result: "ignora hormônios femininos → trava o resultado" },
];

export function EnemySection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Você não falhou.{" "}
            <span className="gradient-text italic">Você foi enganada.</span>
          </h2>
          <p className="text-muted-foreground mt-3">Tudo que te ensinaram sobre emagrecer foi criado para o corpo errado.</p>
        </motion.div>

        <div className="space-y-4">
          {lies.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 bg-white rounded-2xl px-6 py-4 border border-red-100 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                <X className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <span className="font-bold text-foreground">{item.label}</span>
                <span className="text-muted-foreground"> → {item.result}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
