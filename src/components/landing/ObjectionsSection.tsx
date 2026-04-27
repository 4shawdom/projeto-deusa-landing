import { motion } from "framer-motion";

const objections = [
  {
    objection: "\"Já tentei de tudo. Nada funciona comigo.\"",
    response: "Exatamente. Isso prova que o problema não é você — é o método. Você não falhou em emagrecer. Você tentou métodos que falham com o corpo feminino. O Reset foi criado para quem já tentou de tudo e não entende por quê nada funcionou.",
  },
  {
    objection: "\"Isso não vai funcionar pra mim. Meu corpo é diferente.\"",
    response: "Seu corpo não é diferente. Ele está travado. Existe uma razão fisiológica para ele não responder — e é exatamente o que o protocolo resolve. Mulheres que disseram a mesma coisa estão mandando fotos de calças que voltaram a fechar.",
  },
  {
    objection: "\"Não tenho tempo pra mais uma coisa na minha rotina.\"",
    response: "O protocolo inteiro são 12 minutos por dia. Você gasta mais tempo rolando o feed do Instagram. Se você tem 12 minutos, você tem o tempo suficiente para destravar o seu metabolismo.",
  },
];

export function ObjectionsSection() {
  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-4">Sem desculpas</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
            Eu sei o que você está{" "}
            <span className="gradient-text italic">pensando agora.</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {objections.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-white rounded-3xl p-8 border border-primary/10 shadow-sm"
            >
              <p className="font-display text-xl font-bold text-foreground mb-4 italic">
                {item.objection}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed font-body">
                {item.response}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
