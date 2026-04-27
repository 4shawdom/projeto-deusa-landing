import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-12">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 inset-x-0 h-[50%]" style={{ background: "var(--gradient-glow)" }} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-8">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs text-primary font-bold uppercase tracking-wider">Reset Metabólico 45D</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] mb-6 tracking-tight">
          Você não engorda por falta de esforço.
          <br />
          <span className="gradient-text italic">Seu metabolismo está travado.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed">
          Protocolo de 45 dias que destrava a queima de gordura —
          sem dieta restritiva, sem academia, sem sofrimento.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-3">
          <a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 gradient-bg text-white font-bold text-lg sm:text-xl px-10 py-5 rounded-full shadow-[0_10px_40px_hsl(340,42%,60%,0.35)] hover:shadow-[0_15px_50px_hsl(340,42%,60%,0.5)] hover:scale-105 transition-all duration-300">
            Quero destravar meu metabolismo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Garantia de 7 dias</span>
            <span>·</span>
            <span>R$19,90 — pagamento único</span>
            <span>·</span>
            <span>Acesso imediato</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
