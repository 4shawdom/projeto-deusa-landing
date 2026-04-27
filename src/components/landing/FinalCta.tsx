import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function FinalCta() {
  return (
    <section className="py-28 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-8"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
            Ou você resolve isso agora.
          </h2>

          <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal italic text-muted-foreground/70 leading-tight">
            Ou continua presa no mesmo corpo, com a mesma frustração,
            esperando que algo mude sozinho.
          </p>

          <p className="text-xl text-foreground font-semibold max-w-2xl mx-auto">
            Nada muda se nada muda.
          </p>

          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Você já tentou de tudo. Sabe o que acontece quando não faz nada diferente.
            Agora você tem a informação. Tem o protocolo. Tem a garantia.
          </p>

          <p className="text-xl text-foreground font-bold">
            O que falta é a decisão.
          </p>

          <motion.a
            href={PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 gradient-bg text-white font-bold text-lg sm:text-2xl px-12 py-6 rounded-full shadow-[0_15px_40px_hsl(340,42%,60%,0.35)] hover:shadow-[0_20px_60px_hsl(340,42%,60%,0.55)] transition-all duration-300"
          >
            Quero destravar meu metabolismo — R$19,90
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary flex-shrink-0" />
            <span>Garantia incondicional de 7 dias. Se não gostar, devolvemos tudo.</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-muted-foreground/50">
            <span>Acesso imediato</span>
            <span className="hidden sm:block">·</span>
            <span>Pagamento 100% seguro</span>
            <span className="hidden sm:block">·</span>
            <span>Sem mensalidade</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
