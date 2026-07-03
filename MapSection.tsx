import { motion } from "framer-motion";

const stats = [
  { value: "14+", label: "рекламных поверхностей в городе" },
  { value: "500K+", label: "человек видят рекламу еженедельно" },
  { value: "9 лет", label: "на рынке наружной рекламы" },
  { value: "48 ч", label: "средний срок запуска кампании" },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-black/10 px-6 py-24 md:px-14 md:py-32">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <span className="font-display text-xs uppercase tracking-[0.4em] text-black/40">
            01 / О нас
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Наружная реклама, которую заметят
          </h2>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <p className="max-w-lg text-sm leading-relaxed text-black/60 md:text-base">
            Мы владеем и обслуживаем сеть статичных щитов и digital-экранов по
            всему Смоленску. Помогаем брендам выбрать точку с максимальным
            трафиком, разрабатываем макет и берём на себя весь процесс — от
            согласования до монтажа и фотоотчёта.
          </p>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-8 border-t border-black/10 pt-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p className="font-display text-3xl font-bold text-[#ff4d1c] sm:text-4xl">{s.value}</p>
            <p className="mt-2 text-xs uppercase tracking-wide text-black/50">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
