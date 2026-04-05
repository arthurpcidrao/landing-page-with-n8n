import { motion } from "framer-motion";
import { useState } from "react";
import passaporteImg from "@/assets/porta-passaporte.jpg";

const PersonalizationSection = () => {
  const [initials, setInitials] = useState("AB");

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            <span className="bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] bg-clip-text text-transparent">
              Personalização
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Deixe seus acessórios com a sua cara. Personalize com iniciais, designs de Fórmula 1 e equipes de corrida.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-12 lg:flex-row lg:justify-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src={passaporteImg}
              alt="Porta-passaporte personalizado"
              loading="lazy"
              width={320}
              height={320}
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-lg bg-white/80 px-4 py-2 font-display text-3xl font-black tracking-wider text-foreground shadow-sm backdrop-blur-sm">
                {initials}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-sm space-y-6"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Suas iniciais</label>
              <input
                type="text"
                maxLength={3}
                value={initials}
                onChange={(e) => setInitials(e.target.value.toUpperCase())}
                className="w-full rounded-xl border border-border bg-card px-4 py-3 text-center font-display text-2xl font-bold tracking-widest text-foreground outline-none ring-primary focus:ring-2"
              />
            </div>

            <div className="space-y-3">
              {["Iniciais do nome", "Designs inspirados em Fórmula 1", "Equipes de corrida"].map((opt) => (
                <div key={opt} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40">
                  <div className="h-3 w-3 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed]" />
                  <span className="text-sm text-foreground">{opt}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizationSection;
