export interface DoughInputs {
  numBalls: number;
  ballWeight: number;
  hydration: number;
  salt: number;
  yeastType: "fresh" | "dry";
  yeastPercent: number;
}

export interface DoughResults {
  flour: number;
  water: number;
  salt: number;
  yeast: number;
  totalDough: number;
}

export function calculateDough(inputs: DoughInputs): DoughResults {
  const { numBalls, ballWeight, hydration, salt, yeastPercent } = inputs;
  const totalDough = numBalls * ballWeight;
  const divisor = 1 + hydration / 100 + salt / 100 + yeastPercent / 100;
  const flour = totalDough / divisor;
  const water = flour * (hydration / 100);
  const saltGrams = flour * (salt / 100);
  const yeast = flour * (yeastPercent / 100);

  return {
    flour: Math.round(flour),
    water: Math.round(water),
    salt: Math.round(saltGrams * 10) / 10,
    yeast: Math.round(yeast * 10) / 10,
    totalDough: Math.round(totalDough),
  };
}

export type KneadingMethod = "hand" | "spiral" | "tuffante" | "fork";

export const KNEADING_METHODS: Record<
  KneadingMethod,
  { label: string; friction: number }
> = {
  hand: { label: "A mano", friction: 2 },
  spiral: { label: "Espiral", friction: 12 },
  tuffante: { label: "Brazos buceadores", friction: 7.5 },
  fork: { label: "Horquilla", friction: 4.5 },
};

export interface WaterTempInputs {
  ambientTemp: number;
  flourTemp: number;
  method: KneadingMethod;
  targetTemp: number;
}

export function calculateWaterTemp(inputs: WaterTempInputs): number {
  const { ambientTemp, flourTemp, method, targetTemp } = inputs;
  const friction = KNEADING_METHODS[method].friction;
  const waterTemp = targetTemp * 3 - ambientTemp - flourTemp - friction;
  return Math.round(waterTemp * 10) / 10;
}
