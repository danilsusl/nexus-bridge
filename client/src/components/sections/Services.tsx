import { motion } from "framer-motion";
import { Laptop, Briefcase, CreditCard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServicesProps {
  t: any;
}

export function Services({ t }: ServicesProps) {
  const servicesData = [
    {
      id: "consulting",
      title: t.services.consulting.title,
      icon: Laptop,
      desc: t.services.consulting.fullDesc,
      bg: "bg-background"
    },
    {
      id: "payment-agent",
      title: t.services.paymentAgent.title,
      icon: Briefcase,
      desc: t.services.paymentAgent.fullDesc,
      bg: "bg-card/30"
    },
    {
      id: "processing",
      title: t.services.processing.title,
      icon: CreditCard,
      desc: t.services.processing.fullDesc,
      bg: "bg-background"
    }
  ];

  const handleConsultClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="relative z-10">
      {servicesData.map((service, idx) => (
        <div 
          key={service.id} 
          className={`min-h-screen flex items-center py-24 ${service.bg} border-b border-border/10`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}>
              
              <motion.div 
                className="lg:w-1/2"
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 shadow-2xl shadow-primary/20">
                  <service.icon className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-white leading-tight">
                  {service.title}
                </h2>
                <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
                  {service.desc.split('\n\n').map((paragraph: string, pIdx: number) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
                
                <motion.div 
                  className="mt-12"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <Button 
                    size="lg" 
                    onClick={handleConsultClick}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg group shadow-xl shadow-primary/20"
                  >
                    {t.nav.book}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                className="lg:w-1/2 w-full relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/5 to-transparent border border-white/5 shadow-2xl overflow-hidden flex items-center justify-center p-12">
                   <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                   {/* Abstract visual for each service */}
                   {service.id === "consulting" && (
                     <div className="relative w-full h-full flex items-center justify-center">
                       <div className="absolute w-48 h-48 bg-primary/20 rounded-full blur-[80px] animate-pulse" />
                       <Laptop className="w-32 h-32 text-primary/40" strokeWidth={1} />
                     </div>
                   )}
                   {service.id === "payment-agent" && (
                     <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-48 h-48 bg-blue-500/20 rounded-full blur-[80px] animate-pulse" />
                        <Briefcase className="w-32 h-32 text-primary/40" strokeWidth={1} />
                     </div>
                   )}
                   {service.id === "processing" && (
                     <div className="relative w-full h-full flex items-center justify-center">
                        <div className="absolute w-48 h-48 bg-gold-500/20 rounded-full blur-[80px] animate-pulse" />
                        <CreditCard className="w-32 h-32 text-primary/40" strokeWidth={1} />
                     </div>
                   )}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
