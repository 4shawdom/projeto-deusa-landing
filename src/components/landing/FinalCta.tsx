import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function FinalCta() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="space-y-6">
          <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight">
            Ou você resolve isso agora.
            <br />
            <span className="gradient-text italic text-3xl sm:text-5xl font-normal">
              Ou continua no mesmo corpo.
            </span>
          </h2>

          <p className="text-lg text-muted-foreground">
            A diferença é uma decisão de <strong className="text-foreground">R$19,90.</strong>
          </p>

          <motion.a href={PAYMENT_LINK} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 gradient-bg text-white font-bold text-xl px-12 py-6 rounded-full shadow-[0_15px_40px_hsl(340,42%,60%,0.35)] hover:shadow-[0_20px_60px_hsl(340,42%,60%,0.55)] transition-all">
            Quero destravar agora — R$19,90
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary" />
            <span>Garantia de 7 dias — sem burocracia</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
