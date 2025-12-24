import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Nome muito curto"),
  email: z.string().email("E-mail inválido"),
  whatsapp: z.string().min(10, "WhatsApp incompleto"),
  projectType: z.string(),
  budget: z.string(),
  message: z.string().optional(),
});

export default function ContactBooking() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Formulário enviado!",
      description: "Entrarei em contato em breve pelo WhatsApp.",
    });
  }

  return (
    <section id="contact" className="py-24 bg-card relative overflow-hidden border-t border-white/5">
       <div className="container mx-auto px-4 md:px-6 relative z-10">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
           
           <div>
             <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
               Vamos tirar seu projeto do papel?
             </h2>
             <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
               Preencha o formulário para receber um orçamento personalizado ou me chame diretamente no WhatsApp para uma conversa rápida.
             </p>
             
             <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-green-400">Prefere WhatsApp?</h3>
                    <p className="text-sm text-green-200/70">Respondo mais rápido por lá.</p>
                  </div>
                  <Button className="ml-auto bg-green-600 hover:bg-green-700 text-white rounded-full">
                    Chamar Agora
                  </Button>
                </div>
             </div>
           </div>

           <div className="bg-background/50 p-8 rounded-2xl border border-white/10 shadow-2xl">
             <h3 className="text-2xl font-bold mb-6">Solicitar Orçamento</h3>
             <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Seu Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Como devo te chamar?" {...field} className="bg-card/50 border-white/10" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-mail</FormLabel>
                        <FormControl>
                          <Input placeholder="seu@email.com" {...field} className="bg-card/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="(00) 00000-0000" {...field} className="bg-card/50 border-white/10" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Projeto</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-card/50 border-white/10">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="landing-page">Landing Page</SelectItem>
                            <SelectItem value="institucional">Site Institucional</SelectItem>
                            <SelectItem value="ecommerce">Loja Virtual</SelectItem>
                            <SelectItem value="outro">Outro</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="budget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Orçamento Aprox.</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-card/50 border-white/10">
                              <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Até R$ 1.000</SelectItem>
                            <SelectItem value="medium">R$ 1.000 - R$ 3.000</SelectItem>
                            <SelectItem value="high">Acima de R$ 3.000</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mensagem (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Conte um pouco mais sobre o seu negócio..." 
                          className="bg-card/50 border-white/10 min-h-[100px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-white shadow-glow">
                  Solicitar Orçamento Grátis
                </Button>
              </form>
             </Form>
           </div>
         </div>
       </div>
    </section>
  );
}
