import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Пришлите меню",
    description:
      "Ссылка на Instagram, PDF или фото. Остальное сделаем сами.",
  },
  {
    number: "02",
    title: "Запускаем за 48 часов",
    description: "Сайт, WhatsApp, Telegram, доставка и самовывоз.",
  },
  {
    number: "03",
    title: "Принимаете заказы",
    description:
      "Заказ приходит готовой карточкой. Гость остаётся в вашей базе.",
  },
] as const;

export function SolutionSection() {
  return (
    <section
      id="how"
      className="bg-cream py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[760px]">
          <h2 className="heading-section text-balance text-ink">
            Свой канал заказов — это проще, чем кажется
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:mt-18 lg:gap-12">
          {STEPS.map((step, index) => (
            <Reveal
              key={step.number}
              delayMs={index * 70}
              className="group border-t border-ink/20 pt-7 sm:pt-8"
            >
              <span className="font-display text-[56px] font-black leading-none tracking-[-0.05em] text-tomato tabular-nums sm:text-[68px] lg:text-[78px]">
                {step.number}
              </span>
              <h3 className="mt-5 font-display text-[20px] font-bold leading-snug tracking-[-0.025em] text-ink sm:text-[22px]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[34ch] text-[16px] leading-[1.55] text-ink-muted sm:text-[17px]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
