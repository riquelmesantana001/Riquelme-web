import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";

const plans = [
  {
    title: "Site Institucional",
    description: "Ideal para pequenas empresas e profissionais autônomos.",
    price: "A partir de R$ 997",
    features: [
      "Até 5 seções personalizadas",
      "Botão de WhatsApp flutuante",
      "Design 100% Responsivo",
      "Formulário de contato",
      "Otimização básica (SEO)",
      "Hospedagem configurada"
    ],
    highlight: false
  },
  {
    title: "Landing Page Vendas",
    description: "Focada em capturar leads ou vender um único produto/serviço.",
    price: "A partir de R$ 797",
    features: [
      "Copywriting (Textos) persuasivos",
      "Design de Alta Conversão",
      "Carregamento ultra-rápido",
      "Integração com CRM/Email",
      "Pixel do Facebook/Google",
      "Testes A/B inclusos"
    ],
    highlight: true
  },
  {
    title: "Loja Virtual",
    description: "Carrinho, catálogo, meios de pagamento e painel de gestão.",
    price: "A partir de R$ 2.497",
    features: [
      "Catálogo de produtos ilimitado",
      "Carrinho de compras e checkout",
      "Cálculo de frete automático",
      "Pagamento via Pix e Cartão",
      "Painel administrativo fácil",
      "Treinamento de uso"
    ],
    highlight: false
  }
];

export default function PlansTemplates() {
  return (
    <section id="plans" className="py-24 bg-background relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">
            Veja como o meu trabalho funciona
          </h2>
          <p className="text-lg text-muted-foreground">
            Modelos base para você entender o investimento. Cada projeto é único.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ${plan.highlight ? 'md:-mt-8 md:mb-8' : ''}`}
            >
              <Card className={`h-full flex flex-col relative overflow-hidden transition-all duration-300 ${
                plan.highlight 
                  ? 'border-primary shadow-2xl shadow-primary/20 bg-card z-10 scale-105' 
                  : 'border-white/10 bg-card/50 hover:border-primary/30 hover:bg-card/80'
              }`}>
                {plan.highlight && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-secondary" />
                )}
                
                <CardHeader>
                  {plan.highlight && (
                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Mais Popular</span>
                  )}
                  <CardTitle className="text-2xl font-bold text-white">{plan.title}</CardTitle>
                  <CardDescription className="text-base mt-2 text-muted-foreground">{plan.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-sm text-muted-foreground ml-2">/ projeto</span>
                  </div>
                  
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="w-5 h-5 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    className={`w-full group ${plan.highlight ? 'bg-primary hover:bg-primary/90 text-white shadow-glow' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Quero este modelo
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground bg-card/50 inline-block px-4 py-2 rounded-full border border-white/5">
            * Valores podem variar conforme a complexidade. Todos os projetos são 100% personalizados.
          </p>
        </div>
      </div>
    </section>
  );
}
