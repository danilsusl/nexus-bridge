import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ExperienceProps {
  t: any;
}

function AnimatedCounter({ from, to, suffix = "", duration = 2 }: { from: number, to: number, suffix?: string, duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        
        const ease = 1 - Math.pow(1 - progress, 4);
        
        setCount(Math.floor(ease * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Experience({ t }: ExperienceProps) {
  return (
    <section id="experience" className="py-24 bg-card/50 border-y border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {t.experience.titlePart1} <br /> {t.experience.titlePart2} <span className="text-gradient-gold">{t.experience.titleAccent}</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {t.experience.desc}
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-2 border-primary/50 pl-4">
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  <AnimatedCounter from={0} to={4} suffix="+" duration={2} />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                  {t.experience.stats.years}
                </div>
              </div>
              
              <div className="border-l-2 border-primary/50 pl-4">
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
                  $<AnimatedCounter from={0} to={200} suffix="M+" duration={2.5} />
                </div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                  {t.experience.stats.payments}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 w-full aspect-square md:aspect-video relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-background rounded-3xl border border-border/50 shadow-2xl flex items-center justify-center p-8 overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMSIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==')]" />
              <svg viewBox="0 0 400 300" className="w-full h-full text-primary/30 stroke-current drop-shadow-lg">
                <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="80" cy="150" r="6" fill="#D4AF37" className="animate-pulse" />
                  <circle cx="200" cy="80" r="8" fill="#D4AF37" />
                  <circle cx="320" cy="200" r="6" fill="#D4AF37" className="animate-pulse" />
                  <circle cx="250" cy="220" r="4" fill="#D4AF37" />
                  <circle cx="150" cy="230" r="5" fill="#D4AF37" />
                  
                  <path d="M80,150 Q140,100 200,80" className="opacity-50" />
                  <path d="M200,80 Q260,140 320,200" className="opacity-50" />
                  <path d="M80,150 Q160,190 250,220" strokeDasharray="4 4" className="opacity-40" />
                  <path d="M150,230 Q200,150 200,80" className="opacity-30" />
                  <path d="M250,220 Q280,210 320,200" className="opacity-50" />
                  
                  <circle cx="80" cy="150" r="3" fill="#FFF">
                    <animate attributeName="cx" values="80; 200" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="cy" values="150; 80" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="200" cy="80" r="3" fill="#FFF">
                    <animate attributeName="cx" values="200; 320" dur="2.5s" begin="1s" repeatCount="indefinite" />
                    <animate attributeName="cy" values="80; 200" dur="2.5s" begin="1s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
