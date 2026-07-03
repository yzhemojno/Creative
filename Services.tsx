import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    title: "Запуск сети кофеен",
    tag: "Digital + Статика",
    result: "+34% узнаваемости за месяц",
  },
  {
    title: "Открытие ТРЦ «Макси»",
    tag: "LED-экраны",
    result: "61 000 контактов в сутки",
  },
  {
    title: "Федеральный ритейлер",
    tag: "12 щитов по городу",
    result: "Запуск за 5 дней",
  },
  {
    title: "Автосалон премиум-класса",
    tag: "Суперсайт 3×6",
    result: "+120 лидов за квартал",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative border-t border-black/10 px-6 py-24 md:px-14 md:py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-display text-xs uppercase tracking-[0.4em] text-black/40">
            04 / Кейсы
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Результаты клиентов
          </h2>
        </div>
      </div>

      <div className="divide-y divide-black/10 border-t border-black/10">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            data-cursor-hover
            className="group flex flex-col gap-2 py-8 transition-colors hover:bg-black/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-2"
          >
            <div className="flex items-baseline gap-6">
              <span className="font-display text-xs text-black/30">0{i + 1}</span>
              <h3 className="font-display text-xl font-bold uppercase tracking-tight sm:text-2xl">
                {c.title}
              </h3>
            </div>
            <div className="flex items-center gap-6 pl-10 sm:pl-0">
              <span className="text-xs uppercase tracking-wide text-black/50">{c.tag}</span>
              <span className="hidden text-sm font-semibold text-[#ff4d1c] sm:inline">{c.result}</span>
              <ArrowUpRight
                size={20}
                className="text-black/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff4d1c]"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
