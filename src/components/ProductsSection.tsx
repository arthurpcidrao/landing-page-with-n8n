import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import mascaraImg from "@/assets/mascara-dormir.jpg";
import passaporteImg from "@/assets/porta-passaporte.jpg";
import doleiraImg from "@/assets/doleira.jpg";

const products = [
  {
    image: mascaraImg,
    title: "Máscara de Dormir",
    description: "Máscara confortável para voos longos e viagens. Estampas inspiradas em capacetes de Fórmula 1.",
    badge: "Personalizável",
  },
  {
    image: passaporteImg,
    title: "Porta-Passaporte",
    description: "Proteja seus documentos e personalize com suas iniciais ou designs inspirados em equipes da Fórmula 1.",
    badge: "Iniciais • Logos • Corrida",
  },
  {
    image: doleiraImg,
    title: "Doleira de Viagem",
    description: "Bolsa discreta para guardar documentos, dinheiro e cartões com segurança durante a viagem.",
    badge: "Logos • Carros F1 • Iniciais",
  },
];

const ProductsSection = () => {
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
              Conheça os produtos
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={400}
                  height={400}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <Badge variant="secondary" className="mb-3 text-xs">{p.badge}</Badge>
                <h3 className="mb-2 font-display text-xl font-bold text-foreground">{p.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                <Button className="w-full rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#7c3aed] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
                  Personalizar
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
