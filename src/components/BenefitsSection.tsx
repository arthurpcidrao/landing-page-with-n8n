import { motion } from "framer-motion";
import { Moon, ShieldCheck, FolderOpen } from "lucide-react";

const benefits = [
  {
    icon: Moon,
    title: "Conforto",
    description: "A máscara de dormir melhora seu descanso durante voos e viagens longas, bloqueando a luz para um sono profundo e reparador.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança",
    description: "A doleira protege passaporte, dinheiro e cartões contra furtos, mantendo seus pertences seguros e discretos sob a roupa.",
  },
  {
    icon: FolderOpen,
    title: "Organização",
    description: "O porta-passaporte mantém documentos organizados e acessíveis em um só lugar, facilitando check-ins e controles de imigração.",
  },
];

const BenefitsSection = () => {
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
              Por que esses acessórios fazem diferença
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            na viagem
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group rounded-2xl border border-border bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2dd4bf]/10 to-[#7c3aed]/10 transition-transform duration-300 group-hover:scale-110">
                <b.icon className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-6" />
              </div>
              <h3 className="mb-3 font-display text-xl font-bold text-foreground">{b.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
