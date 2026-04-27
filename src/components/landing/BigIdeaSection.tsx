import { motion } from "framer-motion";

export function BigIdeaSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-6">O que realmente está acontecendo</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-8">
            O Travamento Metabólico:{" "}
            <span className="gradient-text italic">por que seu corpo parou de responder</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-lg sm:text-xl leading-relaxed text-foreground/80 font-body"
        >
          <p>
            Imagine que seu metabolismo é como um fogão a lenha.
          </p>
          <p>
            Se você coloca pouca lenha (caloria), o fogo diminui para economizar energia.
          </p>
          <p>
            Se você coloca lenha errada (método errado), o fogo apaga ainda mais rápido.
          </p>
          <p>
            Depois de anos de dieta e treino errado, seu metabolismo entrou em <strong className="text-foreground">modo de defesa</strong>.
          </p>
          <p>
            Ele parou de queimar gordura porque aprendeu que precisa guardar tudo para sobreviver.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="my-8 py-8 px-8 rounded-3xl bg-white border border-primary/10 shadow-sm"
          >
            <p className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
              Não é preguiça. Não é genética ruim.
            </p>
            <p className="text-muted-foreground text-lg mt-3 font-body">
              É uma resposta biológica de proteção — que pode ser revertida
              com o protocolo exato que seu corpo precisa.
            </p>
          </motion.div>

          <p>
            O problema é que nenhuma dieta resolve isso.
          </p>
          <p>
            Nenhum treino de academia resolve isso.
          </p>
          <p className="font-bold text-foreground text-xl sm:text-2xl">
            Para destravar um metabolismo travado, você precisa de um{" "}
            <span className="gradient-text">Reset.</span>
          </p>
          <p>
            Não de mais esforço. De um protocolo específico que reprograma a forma como seu corpo queima gordura.
          </p>
          <p className="font-bold text-foreground">
            Isso é exatamente o que o Reset Metabólico 45D faz.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
