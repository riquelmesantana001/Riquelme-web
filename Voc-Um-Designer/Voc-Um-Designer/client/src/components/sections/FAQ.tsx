import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Em quanto tempo meu site fica pronto?",
    answer: "Depende da complexidade. Uma Landing Page geralmente leva de 5 a 7 dias úteis. Um site institucional completo, cerca de 15 dias. Lojas virtuais podem levar de 20 a 30 dias."
  },
  {
    question: "Quais informações eu preciso enviar?",
    answer: "Preciso da sua logo (se tiver), textos sobre a empresa, fotos dos produtos/serviços e suas informações de contato. Se não tiver textos prontos, posso ajudar a estruturar!"
  },
  {
    question: "Você também cuida da hospedagem e domínio?",
    answer: "Eu te oriento na compra do domínio (seu www) e da hospedagem. O pagamento é feito diretamente por você ao provedor, garantindo que tudo fique no seu nome e propriedade."
  },
  {
    question: "Posso pedir alterações depois de aprovado?",
    answer: "Sim! Durante o processo de criação temos etapas de revisão. Após a entrega final, você tem um período de garantia para ajustes menores."
  },
  {
    question: "Você faz integração com WhatsApp e redes sociais?",
    answer: "Com certeza! Todos os sites incluem botões flutuantes para o WhatsApp e links diretos para suas redes sociais (Instagram, Facebook, LinkedIn)."
  },
  {
    question: "Quais formas de pagamento você aceita?",
    answer: "Aceito Pix (com desconto), cartão de crédito parcelado e transferência bancária. O pagamento geralmente é dividido em entrada + entrega."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading mb-4 text-white">Perguntas Frequentes</h2>
          <p className="text-muted-foreground">Tire suas dúvidas antes de fechar o projeto.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-white/10 rounded-lg px-4 bg-card/50">
              <AccordionTrigger className="text-left font-medium text-lg text-white hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
