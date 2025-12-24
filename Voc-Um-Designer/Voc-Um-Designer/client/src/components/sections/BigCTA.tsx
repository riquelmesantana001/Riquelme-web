import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function BigCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/10 z-0" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 mix-blend-overlay" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading leading-tight">
            Não fique ultrapassado: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Leve seu negócio para o digital.
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Seu concorrente já está online vendendo todos os dias. E você? Vamos criar algo incrível juntos e mudar o patamar da sua empresa.
          </p>
          
          <div className="pt-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white text-lg h-16 px-10 rounded-full shadow-glow animate-pulse hover:animate-none transition-all scale-105"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Quero meu site profissional agora
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
