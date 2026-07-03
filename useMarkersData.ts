import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(100, ((now - start) / duration) * 100);
      setProgress(p);
      if (p < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!visible) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9997] flex flex-col items-center justify-center bg-[#0d0d0d] text-[#f2f1ed]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
        >
          <span className="font-display text-sm uppercase tracking-[0.5em] text-[#f2f1ed]/60">
            Смоленск Медиа
          </span>
          <span className="mt-6 font-display text-6xl font-bold tabular-nums sm:text-8xl">
            {Math.round(progress)}%
          </span>
          <div className="mt-8 h-[2px] w-56 overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#ff4d1c] transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
