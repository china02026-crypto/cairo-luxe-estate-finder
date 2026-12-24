import { useState } from "react";
import { Bath, BedDouble, Check, MapPin, Maximize } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { depthPointerHandlers } from "@/hooks/use-depth";
import {
  CATEGORY_LABELS,
  FILTERS,
  PROPERTIES,
  filterProperties,
  formatPrice,
  propertyInquiryMessage,
  type Property,
  type PropertyFilter,
} from "@/lib/properties";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function Specs({ property }: { property: Property }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground/85">
      <li className="flex items-center gap-1.5">
        <Maximize className="size-4 text-primary" />
        {property.area} م²
      </li>
      <li className="flex items-center gap-1.5">
        <BedDouble className="size-4 text-primary" />
        {property.bedrooms} غرف
      </li>
      <li className="flex items-center gap-1.5">
        <Bath className="size-4 text-primary" />
        {property.bathrooms} حمامات
      </li>
    </ul>
  );
}

function PropertyCard({ property, onDetails }: { property: Property; onDetails: () => void }) {
  return (
    <article
      {...depthPointerHandlers}
      data-depth
      className="depth-card group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-deep hover:border-primary/50 hover:shadow-gold"
    >
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={property.image}
          alt={`${property.title} في ${property.location}`}
          loading="lazy"
          decoding="async"
          className="depth-media size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" />
        <span className="absolute end-4 top-4 rounded-full bg-gold-gradient px-3.5 py-1 text-xs font-bold text-primary-foreground">
          {CATEGORY_LABELS[property.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-bold leading-relaxed text-foreground">{property.title}</h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" />
            {property.location}
          </p>
        </div>

        <Specs property={property} />

        <div className="mt-auto border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">السعر يبدأ من</p>
          <p className="font-display text-2xl font-extrabold text-gold-gradient">
            {formatPrice(property.price)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outlineGold" size="lg" className="px-3" onClick={onDetails}>
            تفاصيل
          </Button>
          <Button asChild variant="whatsapp" size="lg" className="px-3">
            <a
              href={whatsappLink(propertyInquiryMessage(property))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              استفسار واتساب
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Properties({
  filter,
  onFilterChange,
}: {
  filter: PropertyFilter;
  onFilterChange: (filter: PropertyFilter) => void;
}) {
  const [selected, setSelected] = useState<Property | null>(null);
  const visible = filterProperties(PROPERTIES, filter);

  return (
    <section id="properties" className="px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="معرض العقارات"
          title="عقارات مختارة بعناية في التجمع الخامس"
          description="وحدات حصرية في أفضل المواقع، تمت معاينتها ومراجعة أوراقها قبل عرضها عليك."
        />

        <div
          role="group"
          aria-label="تصفية العقارات حسب النوع"
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => onFilterChange(item.value)}
              className={cn(
                "cursor-pointer rounded-full border px-6 py-2.5 text-sm font-bold transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                filter === item.value
                  ? "border-transparent bg-gold-gradient text-primary-foreground shadow-gold"
                  : "border-border bg-card text-foreground/80 hover:border-primary/60 hover:text-primary",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((property, index) => (
            <li key={property.id}>
              <Reveal delay={(index % 3) * 120} className="h-full">
                <PropertyCard property={property} onDetails={() => setSelected(property)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-h-[92svh] max-w-2xl gap-0 overflow-y-auto border-primary/30 bg-card p-0 sm:rounded-xl">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={selected.image}
                alt={`${selected.title} في ${selected.location}`}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-card to-transparent" />
            </div>
            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <DialogHeader className="space-y-2 text-start sm:text-start">
                <DialogTitle className="font-display text-2xl font-extrabold leading-relaxed">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-1.5 text-sm">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  {selected.location}
                </DialogDescription>
              </DialogHeader>

              <Specs property={selected} />
              <p className="leading-loose text-foreground/85">{selected.description}</p>

              <ul className="grid gap-3 sm:grid-cols-2">
                {selected.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground/90">
                    <Check className="size-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">السعر يبدأ من</p>
                  <p className="font-display text-2xl font-extrabold text-gold-gradient">
                    {formatPrice(selected.price)}
                  </p>
                </div>
                <Button asChild variant="whatsapp" size="xl">
                  <a
                    href={whatsappLink(propertyInquiryMessage(selected))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    استفسار واتساب
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
