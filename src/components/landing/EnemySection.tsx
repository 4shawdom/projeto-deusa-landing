import { motion } from "framer-motion";
import { X } from "lucide-react";

const lies = [
  {
    lie: "Déficit calórico",
    truth: "Quando você come muito pouco, seu corpo entra em modo de sobrevivência. O metabolismo cai. O corpo agarra cada grama de gordura que tem. Você emagrece nos primeiros dias — e depois trava. Para sempre.",
  },
  {
    lie: "Treinos intensos todo dia",
    truth: "Treinos longos e exaustivos disparam o cortisol. Cortisol alto no sangue sinaliza para o corpo guardar gordura — especialmente na barriga. Você queima músculo. Mantém gordura. E ainda fica mais cansada.",
  },
  {
    lie: "Reeducação alimentar genérica",
    truth: "Esses programas foram criados para um corpo médio. Não para o corpo feminino. Ignoram o ciclo hormonal, o estrogênio, a progesterona. São métodos que funcionam para homem — e travam a mulher.",
  },
];

export function EnemySection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-6">A verdade que ninguém te conta</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-6">
            Você não falhou.{" "}
            <span className="gradient-text italic">Você foi enganada.</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            Cada método que você tentou não falhou por acidente.
            Ele falhou porque foi construído para corpos diferentes do seu.
            E enquanto você se culpava, o problema real continuava lá — intocado.
          </p>
        </motion.div>

        <div className="space-y-6 mb-12">
          {lies.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-red-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                  <X className="w-4 h-4 text-red-400" />
                </div>
                <p className="font-display text-xl font-bold text-foreground">{item.lie}</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed font-body">{item.truth}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xl sm:text-2xl font-display font-bold text-foreground leading-snug">
            O resultado de tudo isso tem um nome:{" "}
            <span className="gradient-text italic">Travamento Metabólico.</span>
          </p>
          <p className="text-muted-foreground text-lg mt-4 font-body">
            E é exatamente o que está acontecendo com você agora.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
