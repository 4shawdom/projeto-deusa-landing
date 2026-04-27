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
          <p className="text-sm uppercase tracking-widest text-primary font-bold">O mecanismo</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Mais esforço não destrava
            <br />
            <span className="gradient-text italic">um metabolismo em modo de defesa.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Anos de dieta e treino errado ensinaram seu corpo a guardar gordura para sobreviver.
            O único jeito de sair disso é um protocolo que reprograma — não que força.
          </p>

          <div className="bg-white rounded-2xl p-6 border border-primary/10 shadow-sm text-left space-y-3">
            <p className="font-bold text-foreground">O Reset Metabólico 45D entrega:</p>
            <p className="text-muted-foreground text-base">📉 Perda de <strong className="text-foreground">até 10kg em 45 dias</strong> — incluindo gordura abdominal resistente</p>
            <p className="text-muted-foreground text-base">👗 Redução de medidas visível nas primeiras <strong className="text-foreground">2 semanas</strong></p>
            <p className="text-muted-foreground text-base">⚡ Energia de volta — sem aquela sensação de cansaço constante</p>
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
