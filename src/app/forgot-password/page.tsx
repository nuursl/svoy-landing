import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { buildWhatsAppUrl } from "@/lib/site-config";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-cream px-4 py-12">
      <div className="mx-auto w-full max-w-[440px]">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="group">
            <BrandMark />
          </Link>
        </div>
        <div className="rounded-[28px] border border-ink/12 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="font-display text-[22px] font-black text-ink">Сброс пароля</h1>
          <p className="mt-2 text-[15px] text-ink-muted">
            Напишите в поддержку в WhatsApp — поможем восстановить доступ к вашему кабинету.
          </p>
          <a
            href={buildWhatsAppUrl("Здравствуйте! Нужен сброс пароля в «СВОЙ».")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-tomato text-[15px] font-bold text-ink"
          >
            <MessageCircle className="h-4.5 w-4.5" />
            Написать в WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
