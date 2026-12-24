import { describe, expect, it } from "vitest";

import { PROPERTIES, filterProperties, propertyInquiryMessage } from "@/lib/properties";
import { whatsappLink } from "@/lib/site-config";

describe("property filter", () => {
  it("shows every property for الكل", () => {
    expect(filterProperties(PROPERTIES, "all")).toHaveLength(PROPERTIES.length);
  });

  it.each(["villa", "apartment", "duplex"] as const)("shows only %s listings", (category) => {
    const result = filterProperties(PROPERTIES, category);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.category === category)).toBe(true);
  });
});

describe("WhatsApp link", () => {
  it("opens a chat with the given number and the ready message", () => {
    const property = PROPERTIES[0]!;
    const link = new URL(whatsappLink(propertyInquiryMessage(property), "+20 100 000 0000"));
    expect(link.origin + link.pathname).toBe("https://wa.me/201000000000");
    expect(link.searchParams.get("text")).toContain(property.title);
  });
});
