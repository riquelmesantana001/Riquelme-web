import { motion } from "framer-motion";
import { Zap, MousePointerClick, HeartHandshake, LifeBuoy } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Sites rápidos e responsivos",
    description: "Seu site vai carregar rápido e funcionar perfeitamente em qualquer dispositivo: celular, tablet ou computador."
  },
  {
    icon: MousePointerClick,
    title: "Foco em conversão",
    description: "Cada botão, cor e texto é pensado estrategicamente para transformar visitantes em clientes reais."
  },
  {
    icon: HeartHandshake,
    title: "Atendimento humano",
    description: "Sem 'tech-talk' complicado. Explico tudo de forma simples e transparente, focando no seu objetivo."
  },
  {
    icon: LifeBuoy,
    title: "Suporte após a entrega",
    description: "Não te abandono após o lançamento. Você terá um período de suporte para garantir que tudo funcione."
  }
];

export default function WhyRiquelmeWeb() {
  return (
    <section id="why-us" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-2 block">Diferenciais</span>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-6">
            Por que escolher a <span className="text-primary">Riquelme Web</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mais do que código, entrego soluções digitais personalizadas que refletem a identidade única do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
