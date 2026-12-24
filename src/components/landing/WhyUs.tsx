import { Landmark, Scale, ShieldCheck, TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { depthPointerHandlers } from "@/hooks/use-depth";
import { WHY_IMAGE } from "@/lib/properties";
import { WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

import { Reveal } from "./Reveal";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "مصداقية وشفافية كاملة",
    text: "كل وحدة نعرضها تمت معاينتها والتحقق من ملكيتها وتراخيصها، بأسعار حقيقية دون مفاجآت.",
  },
  {
    icon: Scale,
    title: "استشارات قانونية متخصصة",
    text: "فريق قانوني يراجع العقود والمستندات ويتابع التسجيل حتى تنتقل الملكية باسمك بأمان.",
  },
  {
    icon: Landmark,
    title: "حلول تمويلية مرنة",
    text: "نرتب لك أفضل خطط التقسيط والتمويل العقاري مع البنوك والمطورين بما يناسب ميزانيتك.",
  },
  {
    icon: TrendingUp,
    title: "أفضل عوائد الاستثمار",
    text: "تحليل دقيق لأسعار التجمع الخامس لاختيار وحدات ترتفع قيمتها وتحقق عائدًا إيجاريًا مميزًا.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="border-y border-border bg-surface px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div
            {...depthPointerHandlers}
            data-depth
            className="depth-card relative aspect-4/5 overflow-hidden rounded-xl border border-primary/25 shadow-deep sm:aspect-square lg:aspect-4/5"
          >
            <img
              src={WHY_IMAGE}
              alt="واجهة فيلا معاصرة بإضاءة دافئة"
              loading="lazy"
              decoding="async"
              className="depth-media size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
            <p className="absolute inset-x-6 bottom-6 font-display text-xl font-bold leading-relaxed text-foreground sm:text-2xl sm:leading-relaxed">
              «نبيع الثقة أولًا… ثم العقار»
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-bold tracking-widest text-primary">لماذا نحن</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-snug text-foreground sm:text-4xl sm:leading-snug">
              لماذا تختار <span className="text-gold-gradient">V.I.P</span>؟
            </h2>
            <p className="mt-5 text-base leading-loose text-muted-foreground sm:text-lg sm:leading-loose">
              لأن قرار شراء عقار فاخر يستحق شريكًا يعرف السوق جيدًا ويضع مصلحتك أولًا.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feature, index) => (
              <li key={feature.title}>
                <Reveal
                  delay={index * 100}
                  className="h-full rounded-xl border border-border bg-card p-6 transition-colors duration-500 hover:border-primary/50"
                >
                  <span className="flex size-12 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
                    <feature.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-loose text-muted-foreground">{feature.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-10">
            <Button asChild variant="gold" size="xl">
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.consultation)}
                target="_blank"
                rel="noopener noreferrer"
              >
                احجز استشارتك المجانية
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
