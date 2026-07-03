import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    setStatus("sending");
    try {
      // contact.php — простой обработчик почты, лежащий рядом с index.html
      // и работающий на любом хостинге с поддержкой PHP (см. public/contact.php).
      const res = await fetch("contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative border-t border-black/10 bg-[#0d0d0d] px-6 py-24 text-[#f2f1ed] md:px-14 md:py-32">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <span className="font-display text-xs uppercase tracking-[0.4em] text-white/40">
            06 / Контакты
          </span>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
            Готовы разместить рекламу?
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
            Оставьте заявку — подберём поверхность на карте под ваш бюджет и
            свяжемся в течение рабочего дня.
          </p>

          <div className="mt-10 space-y-4 text-sm text-white/70">
            <a href="tel:+74812000000" data-cursor-hover className="flex items-center gap-3 hover:text-white">
              <Phone size={16} className="text-[#ff4d1c]" /> +7 (4812) 00-00-00
            </a>
            <a href="mailto:info@example.com" data-cursor-hover className="flex items-center gap-3 hover:text-white">
              <Mail size={16} className="text-[#ff4d1c]" /> info@example.com
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-[#ff4d1c]" /> г. Смоленск, ул. Большая Советская, 20
            </p>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
        >
          {/* honeypot для защиты от ботов */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

          <input
            required
            name="name"
            placeholder="Ваше имя"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm placeholder:text-white/30 focus:border-[#ff4d1c] focus:outline-none"
          />
          <input
            required
            name="phone"
            placeholder="Телефон"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm placeholder:text-white/30 focus:border-[#ff4d1c] focus:outline-none"
          />
          <input
            name="email"
            type="email"
            placeholder="Email (необязательно)"
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm placeholder:text-white/30 focus:border-[#ff4d1c] focus:outline-none"
          />
          <textarea
            name="message"
            rows={4}
            placeholder="Расскажите о задаче"
            className="resize-none rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-sm placeholder:text-white/30 focus:border-[#ff4d1c] focus:outline-none"
          />

          <button
            type="submit"
            data-cursor-hover
            disabled={status === "sending"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff4d1c] px-6 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-[#0d0d0d] disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={15} className="animate-spin" /> Отправка…
              </>
            ) : (
              <>
                <Send size={15} /> Отправить заявку
              </>
            )}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 size={16} /> Заявка отправлена, спасибо!
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400">
              Не получилось отправить форму. Позвоните нам напрямую или
              попробуйте позже.
            </p>
          )}
        </motion.form>
      </div>

      <p className="mt-20 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-widest text-white/30">
        © {new Date().getFullYear()} СмоленскМедиа — наружная реклама
      </p>
    </section>
  );
}
