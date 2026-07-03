export default function Marquee() {
  const items = [
    "Статичные щиты",
    "Digital LED-экраны",
    "Медиапланирование",
    "Дизайн и печать",
    "Монтаж под ключ",
    "Аналитика трафика",
  ];
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-black/10 bg-[#0d0d0d] py-4 text-[#f2f1ed]">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span
            key={i}
            className="mx-6 flex items-center gap-6 font-display text-sm font-semibold uppercase tracking-widest whitespace-nowrap"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1c]" />
          </span>
        ))}
      </div>
    </div>
  );
}
