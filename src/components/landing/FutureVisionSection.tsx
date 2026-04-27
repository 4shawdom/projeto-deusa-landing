import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

export function FutureVisionSection() {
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
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-6">45 dias a partir de hoje</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-8">
            Imagine como você vai se sentir.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-lg sm:text-xl leading-relaxed text-foreground/80 font-body mb-12"
        >
          <p>
            Você acorda, vai ao guarda-roupa — e coloca aquela calça. A que estava guardada há meses. Ela fecha.
          </p>
          <p>
            Você passa na frente do espelho e para. Olha. E pela primeira vez em muito tempo, não desvia o olhar.
          </p>
          <p>
            Uma amiga te encontra e pergunta: "Você fez alguma coisa? Tá diferente. Tá bem."
          </p>
          <p>
            Você vai à praia, à piscina. Tira foto. Sem evitar, sem esconder.
          </p>
          <p>
            Você acorda com energia. Dorme bem. O corpo está leve.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="py-8 px-8 rounded-3xl bg-primary/5 border border-primary/10"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-foreground italic leading-snug">
              Isso não é fantasia.
            </p>
            <p className="text-foreground/80 text-lg mt-3 font-body">
              É o que acontece quando o metabolismo é destravado e o corpo finalmente trabalha a seu favor.
            </p>
          </motion.div>

          <p className="font-bold text-foreground text-xl sm:text-2xl">
            A única diferença entre continuar como está e chegar lá é uma decisão.
          </p>
          <p>
            E essa decisão custa <span className="gradient-text font-bold">R$19,90.</span>
          </p>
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
            className="group inline-flex items-center gap-3 gradient-bg text-white font-bold px-10 py-5 rounded-full shadow-[0_15px_30px_hsl(340,42%,60%,0.3)] hover:shadow-[0_20px_45px_hsl(340,42%,60%,0.5)] hover:scale-105 transition-all duration-300 text-lg sm:text-xl"
          >
            Quero começar minha transformação
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-sm text-muted-foreground mt-4">Garantia incondicional de 7 dias — sem burocracia</p>
        </motion.div>
      </div>
    </section>
  );
}
