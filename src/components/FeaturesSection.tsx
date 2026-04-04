import { motion } from "framer-motion";
import { Headphones, BatteryFull, Wifi, ShieldCheck, Sparkles, Volume2 } from "lucide-react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: Headphones,
    title: "Cancelamento de Ruído",
    description: "Tecnologia ANC adaptativa que bloqueia até 98% do ruído externo para uma imersão total.",
  },
  {
    icon: BatteryFull,
    title: "40h de Bateria",
    description: "Ouça o dia todo sem preocupação. Carga rápida de 10min garante mais 3h de uso.",
  },
  {
    icon: Volume2,
    title: "Áudio Hi-Res",
    description: "Drivers de 40mm com codec LDAC para qualidade de estúdio sem fio.",
  },
  {
    icon: Wifi,
    title: "Bluetooth 5.3",
    description: "Conexão ultra estável com latência mínima. Pareie dois dispositivos simultaneamente.",
  },
  {
    icon: ShieldCheck,
    title: "Resistência IPX4",
    description: "Proteção contra suor e respingos. Perfeito para treinos e uso diário.",
  },
  {
    icon: Sparkles,
    title: "Design Premium",
    description: "Acabamento em alumínio anodizado com almofadas de espuma viscoelástica.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-primary">Recursos</span>
          <h2 className="mt-3 font-display text-4xl font-bold text-foreground md:text-5xl">
            Projetado para Excelência
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Cada detalhe foi pensado para oferecer a melhor experiência sonora que você já teve.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
