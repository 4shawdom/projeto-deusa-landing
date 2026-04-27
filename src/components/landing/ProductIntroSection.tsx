import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

const includes = [
  "Treinos de 12 minutos que reativam o metabolismo feminino travado",
  "Protocolo de hábitos que sustenta a queima de gordura 24h por dia",
  "Guia de nutrição anti-inflamatória — sem contar caloria, sem passar fome",
  "Protocolo especial para gordura abdominal e corpo pós-parto",
  "Sistema progressivo que vai desbloqueando o metabolismo semana a semana",
];

export function ProductIntroSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-6">O protocolo</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6 tracking-tight">
            O{" "}
            <span className="gradient-text italic">Reset Metabólico 45D</span>
            <br />
            foi criado para um único objetivo:
          </h2>
          <p className="text-xl text-foreground font-semibold">
            Fazer seu corpo voltar a queimar gordura — do jeito que ele deveria fazer desde o começo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-5 text-lg leading-relaxed text-foreground/80 font-body mb-10"
        >
          <p>
            Não é mais uma dieta milagrosa. Não é mais um treino genérico copiado de influencer.
          </p>
          <p>
            É um sistema completo, desenvolvido especificamente para o metabolismo feminino, que age em 3 frentes ao mesmo tempo:
            desbloqueio metabólico, queima de gordura e sustentação do resultado.
          </p>
          <p>
            Em 45 dias, mulheres que nunca conseguiram emagrecer usando métodos convencionais estão perdendo de 6 a 10kg — e mantendo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 border border-primary/10 shadow-sm mb-10"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-6">O que você recebe</p>
          <div className="space-y-4">
            {includes.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4"
              >
                <div className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-base sm:text-lg font-medium text-foreground/90">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href={PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 gradient-bg text-white font-bold px-10 py-5 rounded-full shadow-[0_10px_30px_hsl(340,42%,60%,0.3)] hover:shadow-[0_15px_40px_hsl(340,42%,60%,0.45)] hover:scale-105 transition-all duration-300 text-lg"
          >
            Quero o Reset Metabólico 45D
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
