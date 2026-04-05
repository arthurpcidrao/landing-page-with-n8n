import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-travel.jpg";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 lg:flex-row lg:gap-16 lg:px-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-[140px] opacity-[0.07]" style={{ backgroundImage: "var(--gradient-primary)" }} />

      <div className="z-10 max-w-xl text-center lg:text-left">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
        >
          Nova Coleção 2026
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-display text-5xl font-black leading-[1.1] tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Viaje como
          <span className="block bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] bg-clip-text text-transparent">um campeão</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 text-lg leading-relaxed text-muted-foreground"
        >
          Acessórios de viagem personalizados que combinam conforto, segurança e estilo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <Button
            size="lg"
            className="rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] px-8 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Personalizar meus acessórios
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="z-10 mt-12 lg:mt-0"
      >
        <img
          src={heroImg}
          alt="Coleção de acessórios de viagem com inspiração em Fórmula 1"
          width={560}
          height={400}
          className="rounded-2xl shadow-2xl"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="h-5 w-5 animate-bounce text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
