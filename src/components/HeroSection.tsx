import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full blur-[120px] opacity-10" style={{ backgroundImage: "var(--gradient-primary)" }} />

      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary"
      >
        Lançamento 2026
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="max-w-4xl font-display text-5xl font-black leading-tight tracking-tight text-foreground md:text-7xl"
      >
        O Som Que Você
        <span className="block bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}> Merece Ouvir.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
      >
        Fone de ouvido premium com cancelamento de ruído ativo, 40h de bateria e design que faz diferença.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-10 flex gap-4"
      >
        <Button size="lg" className="rounded-full px-8 font-semibold text-white" style={{ backgroundImage: "var(--gradient-primary)" }}>
          Comprar Agora
        </Button>
        <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold border-muted-foreground/30 text-foreground hover:bg-secondary">
          Saiba Mais
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10"
      >
        <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
