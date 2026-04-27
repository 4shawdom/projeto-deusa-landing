import { motion } from "framer-motion";
import { Timer, BarChart3, Leaf, Heart, Shield, Users } from "lucide-react";

const features = [
  {
    icon: Timer,
    title: "12 minutos por dia",
    desc: "Treinos curtos que ativam o metabolismo feminino com muito mais eficiência do que horas de esteira. Cabem em qualquer rotina.",
  },
  {
    icon: BarChart3,
    title: "Protocolo progressivo",
    desc: "Cada semana se constrói sobre a anterior. O metabolismo vai desbloqueando de forma gradual — e os resultados aparecem e ficam.",
  },
  {
    icon: Leaf,
    title: "Nutrição sem restrição",
    desc: "Princípios anti-inflamatórios que desinflam o corpo e reduzem o inchaço — sem contar caloria, sem passar fome, sem loucura.",
  },
  {
    icon: Heart,
    title: "Respeita seu ciclo",
    desc: "Protocolos alinhados com o ciclo hormonal feminino — a única forma de trabalhar com o corpo em vez de lutar contra ele.",
  },
  {
    icon: Shield,
    title: "Protocolo pós-parto",
    desc: "Rotinas específicas para recuperação pós-parto e gordura abdominal resistente — com progressão segura e resultados visíveis.",
  },
  {
    icon: Users,
    title: "Comunidade exclusiva",
    desc: "Grupo de mulheres em jornada — resultados reais, suporte real, motivação real. Porque transformação é mais fácil em comunidade.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-4">
            O que está incluso
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Tudo que você precisa para{" "}
            <span className="gradient-text italic font-normal">destravar e transformar</span>
          </h2>
          <p className="text-muted-foreground/80 max-w-xl mx-auto font-body text-lg">
            Cada recurso foi criado especificamente para o metabolismo feminino.
            Nada aqui é genérico. Nada aqui foi feito para homens.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl p-8 group border border-primary/5 shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center mb-6 shadow-[0_8px_16px_hsl(340,42%,60%,0.2)] group-hover:shadow-[0_12px_28px_hsl(340,42%,60%,0.35)] transition-all">
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 tracking-tight leading-tight text-foreground/90">{f.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed font-body">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
