import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import lifestyleImg from "@/assets/lifestyle-travel.jpg";

const benefits = [
  { icon: Heart, label: "Conforto" },
  { icon: ShieldCheck, label: "Segurança" },
  { icon: Sparkles, label: "Estilo" },
];

const LifestyleSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-32">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <img
          src={lifestyleImg}
          alt="Viajante no aeroporto"
          loading="lazy"
          className="h-full w-full object-cover opacity-15"
        />
      </motion.div>

      <div className="mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl font-bold md:text-5xl"
        >
          <span className="bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] bg-clip-text text-transparent">
            Viaje melhor
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mt-4 max-w-md text-muted-foreground"
        >
          Acessórios que transformam cada viagem em uma experiência premium.
        </motion.p>

        <div className="mt-12 flex justify-center gap-10">
          {benefits.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#2dd4bf]/15 to-[#7c3aed]/15">
                <b.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">{b.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;
