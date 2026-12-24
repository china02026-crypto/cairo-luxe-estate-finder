import { ChevronDown, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HERO_IMAGE } from "@/lib/properties";
import { WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

import { WhatsAppIcon } from "./icons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh items-end overflow-hidden pb-40 pt-32 md:items-center md:pb-32"
      onPointerMove={(event) => {
        const media = event.currentTarget.querySelector<HTMLElement>("[data-hero-media]");
        if (!media || event.pointerType === "touch") return;
        const rect = event.currentTarget.getBoundingClientRect();
        media.style.setProperty(
          "--mx",
          (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3),
        );
        media.style.setProperty(
          "--my",
          (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3),
        );
      }}
      onPointerLeave={(event) => {
        const media = event.currentTarget.querySelector<HTMLElement>("[data-hero-media]");
        media?.style.setProperty("--mx", "0");
        media?.style.setProperty("--my", "0");
      }}
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          data-hero-media
          src={HERO_IMAGE}
          alt="فيلا مودرن فاخرة مضاءة عند الغروب في التجمع الخامس"
          fetchPriority="high"
          decoding="async"
          className="hero-media size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-background/30" />
        <div className="absolute inset-0 bg-linear-to-l from-background/85 via-background/30 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/40 px-4 py-2 text-sm font-medium text-primary backdrop-blur-md">
            <MapPin className="size-4" />
            التجمع الخامس · القاهرة الجديدة
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.35] text-foreground sm:text-5xl sm:leading-[1.3] lg:text-6xl lg:leading-[1.3]">
            حيث تلتقي <span className="text-gold-gradient">الفخامة</span> بالسكن الراقي في قلب
            التجمع الخامس
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-loose text-foreground/80">
            نختار لك نخبة الفيلات والشقق والدوبلكس في أرقى أحياء القاهرة الجديدة، ونرافقك بخبرة
            واستشارة موثوقة من أول معاينة حتى استلام المفتاح.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <a href="#properties">تصفح العقارات</a>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                تواصل عبر واتساب
              </a>
            </Button>
          </div>
        </div>
      </div>

      <a
        href="#stats"
        aria-label="انتقل إلى الأسفل"
        className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 text-primary/80 motion-safe:animate-bounce md:block"
      >
        <ChevronDown className="size-7" />
      </a>
    </section>
  );
}

