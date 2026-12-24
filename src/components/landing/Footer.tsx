import { Clock, Mail, MapPin, Phone } from "lucide-react";

import logo from "@/assets/vip-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { SITE, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

import { FacebookIcon, InstagramIcon, LinkedInIcon, TikTokIcon, WhatsAppIcon } from "./icons";

const SOCIAL = [
  { href: SITE.social.facebook, label: "فيسبوك", icon: FacebookIcon },
  { href: SITE.social.instagram, label: "إنستجرام", icon: InstagramIcon },
  { href: SITE.social.tiktok, label: "تيك توك", icon: TikTokIcon },
  { href: SITE.social.linkedin, label: "لينكد إن", icon: LinkedInIcon },
];

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#properties", label: "العقارات" },
  { href: "#why", label: "لماذا نحن" },
  { href: "#contact", label: "تواصل معنا" },
];

export function Footer() {
  return (
    <footer id="contact" className="px-5 pt-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-card px-6 py-12 text-center shadow-deep sm:px-12 sm:py-16">
          <div className="gold-hairline absolute inset-x-0 top-0" />
          <h2 className="text-2xl font-extrabold leading-snug text-foreground sm:text-4xl sm:leading-snug">
            جاهز لامتلاك عقارك في <span className="text-gold-gradient">التجمع الخامس</span>؟
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-loose text-muted-foreground">
            تحدث مع مستشارك العقاري الآن واحصل على ترشيحات تناسب ميزانيتك خلال دقائق.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild variant="whatsapp" size="xl">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                تواصل عبر واتساب
              </a>
            </Button>
            <Button asChild variant="outlineGold" size="xl">
              <a href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`}>
                <Phone />
                <span dir="ltr">{SITE.phoneDisplay}</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo.url}
                alt=""
                width={540}
                height={370}
                loading="lazy"
                className="h-14 w-auto"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-wider text-gold-gradient">
                  {SITE.name}
                </span>
                <span className="text-[0.65rem] font-medium tracking-[0.35em] text-muted-foreground">
                  DEVELOPMENTS
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm leading-loose text-muted-foreground">
              وجهتك الموثوقة للعقارات الفاخرة في التجمع الخامس: فيلات، شقق ودوبلكس مختارة بعناية
              لمن يبحث عن الأفضل.
            </p>
            <ul className="mt-6 flex gap-3">
              {SOCIAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex size-11 items-center justify-center rounded-full border border-border text-foreground/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
                  >
                    <item.icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="روابط سريعة">
            <h3 className="text-lg font-bold text-foreground">روابط سريعة</h3>
            <ul className="mt-6 flex flex-col gap-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-lg font-bold text-foreground">تواصل معنا</h3>
            <ul className="mt-6 flex flex-col gap-5 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                {SITE.address}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-5 shrink-0 text-primary" />
                <a
                  href={`tel:${SITE.phoneDisplay.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="hover:text-primary"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 shrink-0 text-primary" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-primary">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 shrink-0 text-primary" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-hairline" />
        <p className="py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {SITE.fullName}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
