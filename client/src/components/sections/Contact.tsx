import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";

import { useCreateContact } from "@/hooks/use-contacts";
import { insertContactRequestSchema } from "@shared/schema";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactProps {
  t: any;
}

export function Contact({ t }: ContactProps) {
  const createContact = useCreateContact();
  
  const form = useForm<z.infer<typeof insertContactRequestSchema>>({
    resolver: zodResolver(insertContactRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof insertContactRequestSchema>) => {
    createContact.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.contact.titlePart1} <span className="text-gradient-gold">{t.contact.titleAccent}</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-card border border-border/50 rounded-3xl overflow-hidden shadow-2xl">
          
          <div className="bg-muted/30 p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            
            <div>
              <h3 className="text-2xl font-bold text-white mb-8">{t.contact.infoTitle}</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border/50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t.contact.labels.email}</h4>
                    <a href="mailto:BRIGHT.SOLUTION.STRATEGY@GMAIL.COM" className="text-lg text-white hover:text-primary transition-colors break-all">
                      BRIGHT.SOLUTION.STRATEGY@GMAIL.COM
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border/50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t.contact.labels.phone}</h4>
                    <a href="tel:085339114961" className="text-lg text-white hover:text-primary transition-colors">
                      085339114961
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border/50 flex items-center justify-center shrink-0">
                    <Send className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t.contact.labels.telegram}</h4>
                    <a href="https://t.me/vii_kuznetsova" target="_blank" rel="noopener noreferrer" className="text-lg text-white hover:text-primary transition-colors">
                      @vii_kuznetsova
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border/50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t.contact.labels.hq}</h4>
                    <p className="text-lg text-white leading-snug">
                      JALAN TAMAN SARI NOMOR 102, Desa/Kelurahan Tuban, Kec. Kuta, Kab. Badung, Provinsi Bali.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>

          <div className="p-10 lg:p-12">
            <h3 className="text-2xl font-bold text-white mb-6">{t.contact.formTitle}</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">{t.contact.labels.name}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="John Doe" 
                          {...field} 
                          className="bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">{t.contact.labels.workEmail}</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="john@company.com" 
                          type="email"
                          {...field} 
                          className="bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all h-12"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">{t.contact.labels.message}</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder={t.contact.placeholder} 
                          className="bg-background border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all min-h-[120px] resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
                  disabled={createContact.isPending}
                >
                  {createContact.isPending ? t.contact.sending : t.contact.send}
                </Button>
                
              </form>
            </Form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
