import { motion } from "framer-motion";

export function IdentificationSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="space-y-4">
          <p className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            Você malha. Faz dieta. Passa fome.
          </p>
          <p className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            E o peso{" "}
            <span className="gradient-text italic">não sai.</span>
          </p>
          <p className="text-lg text-muted-foreground mt-6">
            Isso não é falta de força de vontade.
            É o seu corpo em modo de defesa — travado, sem queimar gordura.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
