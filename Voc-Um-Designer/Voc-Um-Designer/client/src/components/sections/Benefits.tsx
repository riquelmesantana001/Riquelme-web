import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Search, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Mais confiança e credibilidade",
    description: "Um site profissional passa seriedade e mostra que seu negócio é legítimo e confiável.",
    color: "text-primary"
  },
  {
    icon: TrendingUp,
    title: "Vendas todos os dias",
    description: "Sua loja ou vitrine online funciona 24 horas por dia, 7 dias por semana, sem parar.",
    color: "text-secondary"
  },
  {
    icon: Search,
    title: "Você aparece no Google",
    description: "Estrutura otimizada (SEO básico) para que seus clientes encontrem você nas buscas.",
    color: "text-blue-400"
  },
  {
    icon: MessageSquare,
    title: "Atendimento organizado",
    description: "Centralize contatos com formulários inteligentes e botões diretos para o WhatsApp.",
    color: "text-green-400"
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-card/30 border-y border-white/5 relative backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-white">
            Por que seu negócio precisa estar online?
          </h2>
          <p className="text-lg text-muted-foreground">
            Não é apenas sobre ter um site, é sobre ter uma ferramenta que trabalha pelo seu crescimento.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border border-white/5 bg-card hover:bg-card/80 hover:border-primary/30 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shadow-sm mb-4 ${benefit.color}`}>
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold font-heading text-white">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
