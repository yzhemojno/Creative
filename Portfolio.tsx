import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pb-10 pt-32 md:px-14 md:pt-40"
    >
      <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#ff4d1c]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[#0d0d0d]/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="font-display text-xs uppercase tracking-[0.5em] text-black/40">
          Наружная реклама · Смоленск
        </span>
        <h1 className="mt-6 max-w-5xl font-display text-[13vw] font-bold uppercase leading-[0.88] tracking-tight sm:text-[9vw] md:text-[7.2vw]">
          Город
          <br />
          говорит <span className="text-[#ff4d1c]">о вас</span>
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16 flex flex-col justify-between gap-10 md:flex-row md:items-end"
      >
        <p className="max-w-md text-sm leading-relaxed text-black/60 md:text-base">
          Размещаем статичные щиты и цифровые экраны в самых заметных точках
          Смоленска. Подбираем локации, готовим макет и запускаем кампанию —
          от заявки до монтажа за считанные дни.
        </p>

        <a
          href="#map"
          data-cursor-hover
          className="group inline-flex w-fit items-center gap-3 rounded-full border border-black/10 bg-[#0d0d0d] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#ff4d1c]"
        >
          Смотреть карту точек
          <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </a>
      </motion.div>
    </section>
  );
}
