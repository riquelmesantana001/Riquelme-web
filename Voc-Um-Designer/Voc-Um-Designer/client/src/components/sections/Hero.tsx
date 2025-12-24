import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Laptop, Smartphone } from "lucide-react";
import heroImage from "@assets/generated_images/futuristic_website_mockup_on_devices_with_purple_neon_glow.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] opacity-40 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] opacity-30" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 text-center md:text-left"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
            <span className="text-xs md:text-sm font-semibold text-primary tracking-wide uppercase">
              Web Design Profissional
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight md:leading-tight">
            Eleve o seu negócio com um <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-glow">site profissional</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed">
            Criação de sites, lojas virtuais e landing pages sob medida para aumentar suas vendas e presença online.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white shadow-glow hover:shadow-glow-hover transition-all text-lg h-12 px-8 rounded-full"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Fazer meu orçamento
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 hover:bg-white/5 text-white h-12 px-8 rounded-full group"
              onClick={() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver exemplos
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Image/Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-white/10 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />
            <img 
              src={heroImage} 
              alt="Mockup de sites responsivos" 
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          
          {/* Floating badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-card/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl hidden md:block z-20"
          >
            <Laptop className="w-8 h-8 text-primary mb-2" />
            <span className="text-sm font-bold block">100% Responsivo</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-card/80 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl hidden md:block z-20"
          >
            <Smartphone className="w-8 h-8 text-secondary mb-2" />
            <span className="text-sm font-bold block">Mobile First</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
