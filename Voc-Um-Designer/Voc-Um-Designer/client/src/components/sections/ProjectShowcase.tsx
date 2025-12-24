import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Check, X } from "lucide-react";
import loja1 from "@assets/generated_images/minimalist_clothing_store_website_design_mockup.png";
import landing1 from "@assets/generated_images/digital_product_sales_landing_page_mockup.png";
import clinica1 from "@assets/generated_images/medical_clinic_website_design_mockup.png";
import restaurante1 from "@assets/generated_images/restaurant_menu_and_online_ordering_website_mockup.png";
import beleza1 from "@assets/generated_images/beauty_salon_booking_website_mockup.png";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  price: string;
  badge?: string;
  features: string[];
}

const projects: Project[] = [
  {
    id: "1",
    title: "Loja de Roupas Minimalista",
    category: "E-commerce",
    description: "Vitrine elegante para negócio de moda. Carrinho inteligente, galeria de produtos e integração com redes sociais.",
    image: loja1,
    price: "R$ 2.497",
    badge: "Mais Vendido",
    features: [
      "Catálogo de produtos ilimitado",
      "Carrinho de compras funcional",
      "Galerías de imagens",
      "Integração WhatsApp",
      "Responsivo (mobile, tablet, desktop)",
      "SEO básico otimizado"
    ]
  },
  {
    id: "2",
    title: "Landing Page para Infoproduto",
    category: "Landing Page",
    description: "Página focada em conversão. Perfeita para vender cursos, e-books ou serviços digitais com seção de depoimentos.",
    image: landing1,
    price: "R$ 797",
    badge: "Ideal para Iniciantes",
    features: [
      "Copywriting persuasivo",
      "Seção de benefícios",
      "Depoimentos/Testimoniais",
      "Formulário de captura",
      "Pixel Facebook/Google",
      "Otimizado para conversão"
    ]
  },
  {
    id: "3",
    title: "Site Institucional para Clínica",
    category: "Saúde",
    description: "Solução completa para consultórios e clínicas. Agenda de agendamentos, perfil de profissionais e informações de serviços.",
    image: clinica1,
    price: "R$ 1.497",
    badge: "Premium",
    features: [
      "Página de serviços detalhada",
      "Perfil de profissionais",
      "Sistema de agendamento",
      "Mapa de localização",
      "Formulário de contato",
      "Certificações e credibilidade"
    ]
  },
  {
    id: "4",
    title: "Website de Restaurante",
    category: "Alimentação",
    description: "Cardápio online atrativo com fotos de pratos, sistema de reservas e delivery integrado.",
    image: restaurante1,
    price: "R$ 1.797",
    features: [
      "Cardápio digital com categorias",
      "Galeria de pratos",
      "Sistema de reservas",
      "Horários e localização",
      "Links para delivery",
      "Integração redes sociais"
    ]
  },
  {
    id: "5",
    title: "Salão de Beleza - Agendamentos",
    category: "Beleza",
    description: "Plataforma elegante para salões e spas. Galeria de serviços, portfolio de trabalhos e sistema de marcação online.",
    image: beleza1,
    price: "R$ 1.997",
    features: [
      "Portfólio de serviços com fotos",
      "Sistema de agendamento online",
      "Perfil de profissionais",
      "Galeria de transformações",
      "Formulário de contato",
      "Integração WhatsApp"
    ]
  }
];

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-24 bg-gradient-to-b from-background via-zinc-100 dark:via-black/40 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-black dark:text-white">
            Veja exemplos de sites e lojas que posso criar para você
          </h2>
          <p className="text-lg text-gray-600 dark:text-muted-foreground">
            Uma vitrine com modelos reais para você entender como o meu trabalho funciona.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div 
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer bg-white dark:bg-card rounded-xl border-2 border-gray-200 dark:border-white/10 overflow-hidden hover:shadow-xl dark:hover:shadow-primary/20 transition-all duration-300 hover:border-primary dark:hover:border-primary/50 flex flex-col h-full"
              >
                {/* Image Container */}
                <div className="relative w-full h-48 md:h-56 overflow-hidden bg-gray-100 dark:bg-black/20 group-hover:opacity-90 transition-opacity">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.badge && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary hover:bg-primary text-white shadow-lg">
                        {project.badge}
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-primary dark:text-primary uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-black dark:text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-muted-foreground mb-4 leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 pt-4 border-t border-gray-200 dark:border-white/10">
                    <span className="text-sm text-gray-500 dark:text-muted-foreground">A partir de</span>
                    <p className="text-2xl font-bold text-primary dark:text-primary">
                      {project.price}
                    </p>
                  </div>

                  {/* Button */}
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
                    onClick={() => setSelectedProject(project)}
                  >
                    Ver detalhes do modelo
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-600 dark:text-muted-foreground bg-white/50 dark:bg-card/50 inline-block px-6 py-3 rounded-full border border-gray-200 dark:border-white/10">
            Esses são apenas exemplos. Seu site ou loja será personalizado com a identidade visual do seu negócio.
          </p>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-card">
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2 gap-6 pt-4">
                {/* Image */}
                <div>
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-auto rounded-lg border border-gray-200 dark:border-white/10"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col">
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-3xl font-bold text-black dark:text-white mt-2 mb-3">
                      {selectedProject.title}
                    </h2>
                    <p className="text-gray-600 dark:text-muted-foreground mb-6">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black dark:text-white mb-4">O que está incluso:</h3>
                    <ul className="space-y-3">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-muted-foreground">
                          <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto space-y-4">
                    <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-gray-200 dark:border-white/10">
                      <p className="text-sm text-gray-500 dark:text-muted-foreground mb-1">Investimento a partir de</p>
                      <p className="text-3xl font-bold text-primary">{selectedProject.price}</p>
                    </div>

                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-white text-lg h-12 shadow-glow"
                      onClick={() => {
                        setSelectedProject(null);
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Solicitar orçamento com esse modelo
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </section>
  );
}
