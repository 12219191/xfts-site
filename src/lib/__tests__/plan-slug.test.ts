import { describe, it, expect } from "vitest";
import { planSlugFromPriceId, planoForApp } from "@/lib/flexus-apps";

describe("plano canônico", () => {
  it("Estética recebe slug sem acento", () => {
    expect(planoForApp("estetica", "flexus_estetica_basico_mensal")).toBe("basico");
    expect(planoForApp("estetica", "flexus_estetica_pro_anual")).toBe("pro");
  });
  it("demais sistemas mantêm o nome exibido", () => {
    expect(planoForApp("barbearia", "flexus_barbearia_basico_mensal")).toBe("Básico");
  });
  it("slug do Flow preserva tiers próprios", () => {
    expect(planSlugFromPriceId("flexus_flow_business_mensal")).toBe("business");
    expect(planSlugFromPriceId(null)).toBeNull();
  });
});
