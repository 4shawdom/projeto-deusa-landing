import { motion } from "framer-motion";

export function IdentificationSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="space-y-5">
          <p className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            Você já ficou parada na frente do espelho
            <br />
            <span className="gradient-text italic">e desviou o olhar.</span>
          </p>
          <p className="text-lg text-muted-foreground">
            Já escolheu a roupa que esconde. Recusou foto. Evitou praia.
            Fez dieta, malhou, se privou — e a balança quase não moveu.
          </p>
          <p className="text-xl font-bold text-foreground">
            Isso não é falta de esforço. É efeito platô.
            Seu metabolismo travou — e nenhuma dieta convencional resolve isso.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
