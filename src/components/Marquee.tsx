const PHRASES = [
  "0% КОМИССИИ",
  "СВОЙ КАНАЛ",
  "ВАШИ ГОСТИ",
  "БЕЗ АГРЕГАТОРОВ",
] as const;

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {PHRASES.map((phrase) => (
        <span
          key={phrase}
          className="inline-flex items-center gap-8 font-display text-[22px] font-black tracking-[-0.03em] text-ink uppercase whitespace-nowrap sm:gap-12 sm:text-[32px] lg:text-[40px]"
        >
          {phrase}
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-ink sm:h-3 sm:w-3"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Ключевые преимущества"
      className="marquee-wrapper relative overflow-hidden border-y border-ink/15 bg-tomato py-5 sm:py-6"
    >
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </section>
  );
}
