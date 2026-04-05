import { motion } from "framer-motion";
import { Luggage, CreditCard, ShieldCheck, Moon } from "lucide-react";

const items = [
  { icon: Luggage, label: "Mala" },
  { icon: CreditCard, label: "Porta-passaporte" },
  { icon: ShieldCheck, label: "Doleira" },
  { icon: Moon, label: "Máscara de dormir" },
];

const ComplementSection = () => {
  return (
    <section className="px-6 py-24 bg-secondary/30">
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
              O complemento perfeito para sua mala
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Esses acessórios complementam as malas e bolsas de viagem da marca, formando o kit completo do viajante.
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-4 overflow-x-auto pb-4">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">{item.label}</span>
              {i < items.length - 1 && (
                <div className="hidden" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Connection arrows */}
        <div className="mt-2 flex items-center justify-center gap-[4.5rem]">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              className="h-[2px] w-12 bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] origin-left"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplementSection;
