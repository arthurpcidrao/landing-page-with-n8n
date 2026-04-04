import { motion } from "framer-motion";
import headphone1 from "@/assets/headphone-1.jpg";
import headphone2 from "@/assets/headphone-2.jpg";
import headphone3 from "@/assets/headphone-3.jpg";

const images = [
  { src: headphone1, alt: "Fone SoundPro - Vista frontal com acabamento turquesa e roxo" },
  { src: headphone2, alt: "Fone SoundPro - Vista lateral com iluminação LED turquesa" },
  { src: headphone3, alt: "Fone SoundPro - Vista superior dobrado com detalhes roxos" },
];

const ProductBanner = () => {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-primary">Galeria</span>
          <h2 className="mt-3 font-display text-4xl font-bold text-foreground md:text-5xl">
            Conheça Cada Detalhe
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group overflow-hidden rounded-xl border border-border bg-card"
            >
              <div className="overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductBanner;
