import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import logo from "@/assets/vip-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { SITE, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#properties", label: "العقارات" },
  { href: "#why", label: "لماذا نحن" },
  { href: "#contact", label: "تواصل معنا" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        solid
          ? "border-b border-primary/20 bg-background/85 shadow-deep backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="التنقل الرئيسي"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-500 lg:px-8",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label={SITE.fullName}>
          <img src={logo.url} alt="" width={540} height={370} className="h-10 w-auto" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-wider text-gold-gradient">
              {SITE.name}
            </span>
            <span className="text-[0.6rem] font-medium tracking-[0.35em] text-muted-foreground">
              DEVELOPMENTS
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-2 text-sm font-medium text-foreground/85 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
            >
              حجز استشارة
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="md:hidden"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-4 text-base font-medium text-foreground/90 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="gold" size="xl" className="mt-5 w-full">
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
            >
              حجز استشارة
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
