export interface Flour {
  id: string;
  name: string;
  type: string;
  wStrength: string;
  absorptionRange: string;
  recommendedHydration: number;
}

export const FLOURS: Flour[] = [
  {
    id: "polselli-classica",
    name: "Polselli Classica",
    type: "00",
    wStrength: "270",
    absorptionRange: "60–70%",
    recommendedHydration: 62,
  },
  {
    id: "5stagioni-rossa",
    name: "5 Stagioni Rossa",
    type: "00",
    wStrength: "310–390",
    absorptionRange: "≥57%",
    recommendedHydration: 60,
  },
  {
    id: "dallagiovanna",
    name: "Dallagiovanna Napoletana",
    type: "00",
    wStrength: "310",
    absorptionRange: "56–60%",
    recommendedHydration: 58,
  },
  {
    id: "caputo-pizzeria",
    name: "Caputo Pizzería",
    type: "00",
    wStrength: "260–280",
    absorptionRange: "55–62%",
    recommendedHydration: 60,
  },
  {
    id: "custom",
    name: "Otra harina",
    type: "—",
    wStrength: "—",
    absorptionRange: "—",
    recommendedHydration: 60,
  },
];
