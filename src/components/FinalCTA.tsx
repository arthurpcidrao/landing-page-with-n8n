import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden px-6 py-32">
      {/* Animated gradient bg */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(135deg, #2dd4bf 0%, #7c3aed 50%, #2dd4bf 100%)", backgroundSize: "200% 200%", animation: "gradientShift 8s ease infinite" }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl text-center"
      >
        <h2 className="font-display text-3xl font-bold md:text-5xl">
          <span className="bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] bg-clip-text text-transparent">
            Leve sua viagem para outro nível
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Acessórios personalizados para quem quer viajar com conforto, segurança e estilo.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            className="rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] px-10 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Personalizar agora
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-muted-foreground/30 px-10 font-semibold text-foreground transition-all duration-300 hover:bg-secondary"
          >
            Explorar coleção
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTA;
