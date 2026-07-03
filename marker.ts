import { motion } from "framer-motion";
import { LayoutTemplate, MonitorPlay, Route, Wrench } from "lucide-react";

const services = [
  {
    icon: LayoutTemplate,
    title: "Статичные щиты",
    text: "Классические билборды 3×6 и 6×3 м в проходных и трафиковых местах города.",
  },
  {
    icon: MonitorPlay,
    title: "Digital-экраны",
    text: "LED-поверхности с гибким расписанием роликов и быстрой заменой креатива.",
  },
  {
    icon: Route,
    title: "Медиапланирование",
    text: "Подбор точек под задачу и бюджет с опорой на реальный трафик района.",
  },
  {
    icon: Wrench,
    title: "Монтаж под ключ",
    text: "Печать, установка и демонтаж креативов — полный цикл силами нашей команды.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative border-t border-black/10 px-6 py-24 md:px-14 md:py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-display text-xs uppercase tracking-[0.4em] text-black/40">
            03 / Услуги
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Что мы делаем
          </h2>
        </div>
      </div>

      <div className="grid gap-px overflow-hidden rounded-[2rem] border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            data-cursor-hover
            className="group flex flex-col justify-between gap-10 bg-[#f2f1ed] p-8 transition-colors hover:bg-[#0d0d0d] hover:text-white"
          >
            <s.icon size={28} className="text-[#ff4d1c]" />
            <div>
              <h3 className="font-display text-lg font-bold uppercase">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-black/60 group-hover:text-white/60">
                {s.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
