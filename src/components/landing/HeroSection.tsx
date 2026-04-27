import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Star } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-0 left-0 right-0 h-[60%]" style={{ background: "var(--gradient-glow)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4 w-full text-center">

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-10"
        >
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-bold uppercase tracking-wider">
            Protocolo Reset Metabólico 45D
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] mb-8 tracking-tight"
        >
          Eles te ensinaram a{" "}
          <span className="gradient-text italic">emagrecer errado.</span>
          <br />
          <span className="text-foreground/50 text-3xl sm:text-4xl lg:text-5xl font-normal italic">
            E seu corpo pagou o preço.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-4 max-w-2xl mx-auto font-body"
        >
          Cada dieta que você fez. Cada treino. Cada sacrifício.
          E no fim — o peso não saiu. Ou saiu e voltou tudo.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-lg sm:text-xl text-foreground font-semibold mb-10 max-w-2xl mx-auto"
        >
          Isso não é fracasso. Isso é o resultado previsível de seguir
          um método criado para o corpo errado.{" "}
          <span className="gradient-text font-bold">Existe um motivo científico para isso — e tem solução.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col items-center gap-4"
        >
          <a
            href={PAYMENT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 gradient-bg text-white font-bold text-base sm:text-lg px-10 py-5 rounded-full shadow-[0_10px_40px_hsl(340,42%,60%,0.35)] hover:shadow-[0_15px_50px_hsl(340,42%,60%,0.5)] hover:scale-105 transition-all duration-300"
          >
            Quero entender e resolver de vez
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-sm text-muted-foreground">
            Por apenas <strong className="text-foreground">R$19,90</strong> · Acesso imediato · Garantia de 7 dias
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {[
            { icon: Star, text: "+5.000 mulheres transformadas" },
            { icon: ShieldCheck, text: "Garantia incondicional de 7 dias" },
            { icon: Zap, text: "Acesso imediato" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-primary/10 text-xs text-foreground/70 font-semibold shadow-sm">
              <Icon className="w-3.5 h-3.5 text-primary" />
              {text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
