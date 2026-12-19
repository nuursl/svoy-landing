import Link from "next/link";

export default function AdminStaticPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <div className="max-w-[480px] rounded-[28px] border border-ink/12 bg-white p-8 shadow-sm">
        <h1 className="font-display text-[24px] font-black text-ink">Админ-панель</h1>
        <p className="mt-3 text-[15px] leading-[1.55] text-ink-muted">
          Платформенная админка с ролью <code>ADMIN</code>, лидами и управлением заведениями
          работает на серверной версии (ветка{" "}
          <a
            href="https://github.com/nuursl/svoy-landing/tree/fullstack"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-tomato-text underline"
          >
            fullstack
          </a>
          ), так как GitHub Pages обслуживает только статику.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-ink px-7 text-[15px] font-semibold text-cream"
        >
          На главную
        </Link>
      </div>
    </main>
  );
}
