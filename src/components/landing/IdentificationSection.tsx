import { motion } from "framer-motion";

export function IdentificationSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="relative z-10 max-w-3xl mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-lg sm:text-xl leading-relaxed text-foreground/80 font-body"
        >
          <p>
            Você acorda de manhã e a primeira coisa que faz é evitar o espelho.
          </p>
          <p>
            Ou você olha — e não se reconhece mais.
          </p>
          <p>
            Vai ao guarda-roupa e escolhe o que esconde. Não o que você gosta.
          </p>
          <p>
            Você já recusou convite de praia. De piscina. De foto.
          </p>
          <p>
            Já ficou parada em frente a uma calça que não fecha mais e sentiu aquela mistura horrível de raiva, vergonha e frustração.
          </p>
          <p>
            Você vê mulheres comendo de tudo, sem academia, sem esforço — e o corpo delas é o que você quer.
          </p>
          <p>
            E aí vem o pensamento que machuca de verdade:
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="my-10 py-8 px-8 rounded-3xl border-l-4 border-primary bg-primary/5"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-foreground italic leading-snug">
              "Será que tem alguma coisa errada comigo?"
            </p>
          </motion.div>

          <p className="font-semibold text-foreground">
            Não tem nada errado com você.
          </p>
          <p>
            O que aconteceu é muito mais simples — e muito mais injusto.
          </p>
          <p className="font-bold text-foreground text-xl sm:text-2xl">
            Você foi enganada por um sistema que nunca foi feito para o seu corpo.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
