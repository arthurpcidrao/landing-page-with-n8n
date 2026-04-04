import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="px-6 py-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-card p-12 text-center md:p-20"
        style={{ boxShadow: "var(--shadow-glow)" }}
      >
        <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
          Pronto Para Elevar Seu Som?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Frete grátis para todo o Brasil. Garantia de 2 anos. Devolução em até 30 dias.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" className="rounded-full px-10 font-semibold text-white" style={{ backgroundImage: "var(--gradient-primary)" }}>
            R$ 899,00 — Comprar
          </Button>
          <span className="text-sm text-muted-foreground">ou 12x de R$ 74,92</span>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
