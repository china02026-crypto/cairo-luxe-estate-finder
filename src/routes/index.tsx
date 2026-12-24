import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { Properties } from "@/components/landing/Properties";
import { Stats } from "@/components/landing/Stats";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { WhyUs } from "@/components/landing/WhyUs";
import { useScrollDepth } from "@/hooks/use-depth";
import { HERO_IMAGE, isPropertyFilter, type PropertyFilter } from "@/lib/properties";

const TITLE = "V.I.P Developments | عقارات فاخرة في التجمع الخامس";
const DESCRIPTION =
  "فيلات وشقق ودوبلكس فاخرة في قلب التجمع الخامس، مع استشارات قانونية وتمويلية وأفضل عوائد الاستثمار العقاري.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { type?: string } => {
    const type = search["type"];
    return typeof type === "string" && type ? { type } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
    links: [{ rel: "preload", as: "image", href: HERO_IMAGE, fetchPriority: "high" }],
  }),
  component: Index,
});

function Index() {
  const { type } = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: PropertyFilter = isPropertyFilter(type) ? type : "all";
  useScrollDepth();

  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Properties
          filter={filter}
          onFilterChange={(next) =>
            navigate({
              to: ".",
              search: next === "all" ? {} : { type: next },
              replace: true,
              resetScroll: false,
            })
          }
        />
        <WhyUs />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
