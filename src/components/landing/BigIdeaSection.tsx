import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function BigIdeaSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="space-y-6">
          <p className="text-sm uppercase tracking-widest text-primary font-bold">A descoberta</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Seu corpo não precisa de mais esforço.
            <br />
            <span className="gradient-text italic">Precisa de desbloqueio.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Anos de dieta e treino errado colocaram seu metabolismo em modo de defesa.
            Ele parou de queimar gordura para se proteger. Mais esforço piora.
            O que resolve é um <strong className="text-foreground">Reset.</strong>
          </p>

          <div className="bg-white rounded-2xl p-6 border border-primary/10 shadow-sm text-left">
            <p className="font-bold text-foreground mb-2">O Protocolo Reset Metabólico 45D:</p>
            <p className="text-muted-foreground text-base">
              Treinos de 12 minutos específicos para o metabolismo feminino que desbloqueiam
              a queima de gordura progressivamente — sem dieta restritiva, sem academia.
            </p>
          </div>

          <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 gradient-bg text-white font-bold px-8 py-4 rounded-full shadow-[0_10px_30px_hsl(340,42%,60%,0.3)] hover:scale-105 transition-all duration-300">
            Quero o Reset Metabólico 45D
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
