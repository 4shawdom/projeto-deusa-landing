import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Acesso imediato ao protocolo",
    desc: "Após o pagamento, você acessa o app na mesma hora. Tudo organizado, passo a passo, sem dúvida sobre o que fazer.",
    detail: "Dia 1",
  },
  {
    number: "02",
    title: "12 minutos por dia — em casa",
    desc: "Treinos curtos, específicos para o metabolismo feminino. Sem academia, sem equipamento, sem hora marcada. Cabe em qualquer rotina.",
    detail: "Dias 1 a 45",
  },
  {
    number: "03",
    title: "Corpo destravado, queima acelerada",
    desc: "Nas primeiras 2 semanas, o metabolismo começa a sair do modo de defesa. A barriga reduz. A energia volta. A roupa começa a ficar larga.",
    detail: "A partir da semana 2",
  },
  {
    number: "04",
    title: "Transformação visível em 45 dias",
    desc: "Até 10kg a menos. Medidas reduzidas. Você no espelho — e pela primeira vez em muito tempo, você vai querer olhar.",
    detail: "Dia 45",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-16 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent" />
      <div className="relative z-10 max-w-2xl mx-auto px-4">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-3">Como funciona</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
            Do dia 1 ao dia 45 —
            <br />
            <span className="gradient-text italic">o que acontece com o seu corpo</span>
          </h2>
        </motion.div>

        <div className="relative space-y-4">
          {/* Linha vertical conectando os steps */}
          <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20 hidden sm:block" />

          {steps.map((step, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="flex gap-5 items-start bg-white rounded-2xl px-6 py-5 border border-primary/5 shadow-sm"
            >
              {/* Número */}
              <div className="w-11 h-11 rounded-full gradient-bg flex items-center justify-center flex-shrink-0 shadow-md z-10">
                <span className="text-white text-xs font-bold">{step.number}</span>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                  <p className="font-display text-lg font-bold text-foreground leading-tight">{step.title}</p>
                  <span className="text-xs font-bold text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10 whitespace-nowrap">
                    {step.detail}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
