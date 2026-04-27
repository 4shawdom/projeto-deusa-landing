import { motion } from "framer-motion";
import { Check, Shield, Infinity, ArrowRight, Zap } from "lucide-react";

const PAYMENT_LINK = "https://pay.cakto.com.br/nftmszh_823144";

const includes = [
  "Protocolo Reset Metabólico 45D completo",
  "Treinos de 12 min em casa — sem equipamento",
  "Guia de nutrição anti-inflamatória feminina",
  "Protocolo gordura abdominal e pós-parto",
  "Sistema de hábitos diários com checklists",
  "Acesso vitalício + todas as atualizações",
];

const bonuses = [
  {
    emoji: "🚨",
    title: "BÔNUS 1: Protocolo de Emergência — Primeiros 7 Dias",
    desc: "Desinche e perca os primeiros quilos rápido. Resultado visível na primeira semana para te motivar a continuar.",
    value: "R$47",
  },
  {
    emoji: "😴",
    title: "BÔNUS 2: Guia Anti-Cortisol — Sono e Estresse",
    desc: "Cortisol alto é o maior inimigo da perda de peso feminina. Este guia elimina esse bloqueio em 7 dias.",
    value: "R$37",
  },
  {
    emoji: "🛒",
    title: "BÔNUS 3: Lista de Compras Aceleradora",
    desc: "O que comprar no mercado hoje para acelerar o metabolismo — sem gastar mais do que você já gasta.",
    value: "R$27",
  },
];

export function OfferSection() {
  return (
    <section id="offer" className="py-20 relative overflow-hidden bg-background">
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm uppercase tracking-widest text-primary font-bold mb-4">A oferta</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Até 10kg a menos em 45 dias.
            <br />
            <span className="gradient-text italic">Por menos que um café.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A calça fecha. O espelho muda. Os elogios chegam.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] overflow-hidden border border-primary/10 shadow-2xl"
        >
          {/* Price */}
          <div className="gradient-bg px-8 pt-10 pb-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full mb-6 animate-pulse border border-white/20 uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5 fill-white" />
                Preço sobe em breve
              </div>

              {/* Value stack */}
              <div className="text-left space-y-1 mb-6 max-w-xs mx-auto">
                <p className="text-white/60 text-sm line-through">Protocolo principal: R$197</p>
                <p className="text-white/60 text-sm line-through">Bônus 1: R$47</p>
                <p className="text-white/60 text-sm line-through">Bônus 2: R$37</p>
                <p className="text-white/60 text-sm line-through">Bônus 3: R$27</p>
                <p className="text-white/40 text-sm">Total: R$308</p>
              </div>

              <p className="text-white/80 font-bold text-base uppercase tracking-widest mb-2">Você paga apenas</p>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-white text-3xl font-bold">R$</span>
                <span className="text-7xl sm:text-8xl font-bold text-white tracking-tighter">19</span>
                <span className="text-3xl font-bold text-white mt-2">,90</span>
              </div>
              <p className="text-white/80 font-semibold">Pagamento único · Acesso para sempre</p>
            </div>
          </div>

          <div className="px-8 py-8 space-y-8">
            {/* Includes */}
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-4">Incluído</p>
              <div className="space-y-3">
                {includes.map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full gradient-bg flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-base font-medium text-foreground/80">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bonuses */}
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-4">Bônus exclusivos — grátis hoje</p>
              <div className="space-y-4">
                {bonuses.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 bg-primary/5 rounded-2xl p-4 border border-primary/10"
                  >
                    <span className="text-2xl flex-shrink-0">{b.emoji}</span>
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-bold text-sm text-foreground leading-snug">{b.title}</p>
                        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full flex-shrink-0 whitespace-nowrap">Grátis</span>
                      </div>
                      <p className="text-sm text-muted-foreground font-body">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-green-50 border border-green-100 rounded-2xl p-6 text-center">
              <Shield className="w-10 h-10 text-green-500 mx-auto mb-3" />
              <p className="font-bold text-foreground text-lg mb-2">Garantia Incondicional de 7 Dias</p>
              <p className="text-sm text-muted-foreground font-body">
                Entrou, testou, não gostou por qualquer motivo — devolvemos 100% do seu dinheiro.
                Sem pergunta. Sem burocracia. O risco é todo nosso.
              </p>
            </div>

            {/* CTA */}
            <motion.a
              href={PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 gradient-bg text-white font-bold py-5 rounded-full text-lg shadow-[0_15px_30px_hsl(340,42%,60%,0.3)] hover:shadow-[0_20px_45px_hsl(340,42%,60%,0.5)] transition-all"
            >
              Quero destravar meu metabolismo agora
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Garantia de 7 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Infinity className="w-4 h-4 text-primary" />
                <span>Acesso vitalício</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
