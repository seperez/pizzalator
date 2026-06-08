"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { calculateDough, calculateWaterTemp, KNEADING_METHODS, type KneadingMethod } from "@/lib/calculations";
import { FLOURS, type Flour } from "@/data/flours";

function NumInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
}) {
  const [raw, setRaw] = useState(String(value));
  const focused = useRef(false);

  // Sync when parent changes value externally (e.g. flour preset), but not while typing
  useEffect(() => {
    if (!focused.current) setRaw(String(value));
  }, [value]);

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium tracking-widest uppercase text-oven-secondary">
        {label}
      </label>
      <div className="relative">
        <input
          type="number"
          value={raw}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            setRaw(e.target.value);
            const v = parseFloat(e.target.value);
            if (!isNaN(v)) onChange(v);
          }}
          onFocus={() => { focused.current = true; }}
          onBlur={() => {
            focused.current = false;
            if (raw === "" || isNaN(parseFloat(raw))) setRaw(String(value));
          }}
          className="w-full bg-oven-black border border-oven-border rounded-lg px-4 py-3 font-mono text-oven-text text-lg focus:outline-none focus:border-oven-gold transition-colors"
          suppressHydrationWarning
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-oven-secondary text-sm font-mono pointer-events-none">
            {unit}
          </span>
        )}
      </div>
      {hint && <p className="text-xs text-oven-secondary/60">{hint}</p>}
    </div>
  );
}

function ResultRow({
  label,
  value,
  unit,
  highlight = false,
  delay = 0,
}: {
  label: string;
  value: string | number;
  unit: string;
  highlight?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`flex items-baseline justify-between py-3 border-b border-oven-border/50 animate-fade-in`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="text-sm text-oven-secondary tracking-wide">{label}</span>
      <div className="flex items-baseline gap-1.5">
        <span
          className={`font-mono text-2xl font-semibold ${
            highlight
              ? "text-oven-gold result-glow"
              : "text-oven-text"
          }`}
        >
          {value}
        </span>
        <span className="text-oven-secondary text-sm font-mono">{unit}</span>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-light italic text-oven-text tracking-wide">
      {children}
    </h2>
  );
}

function FlourPill({ flour, selected, onClick }: { flour: Flour; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
        selected
          ? "bg-oven-red border-oven-red text-white"
          : "bg-transparent border-oven-border text-oven-secondary hover:border-oven-gold hover:text-oven-text"
      }`}
    >
      {flour.name}
    </button>
  );
}

export default function Home() {
  // ── Dough state ──────────────────────────────────────────────
  const [numBalls, setNumBalls] = useState(4);
  const [ballWeight, setBallWeight] = useState(280);
  const [hydration, setHydration] = useState(60);
  const [salt, setSalt] = useState(3);
  const [yeastType, setYeastType] = useState<"fresh" | "dry">("fresh");
  const [yeastPercent, setYeastPercent] = useState(0.08);
  const [selectedFlourId, setSelectedFlourId] = useState("polselli-classica");

  // ── Water temp state ─────────────────────────────────────────
  const [ambientTemp, setAmbientTemp] = useState(22);
  const [flourTemp, setFlourTemp] = useState(20);
  const [method, setMethod] = useState<KneadingMethod>("hand");
  const [targetTemp, setTargetTemp] = useState(24);

  // ── Calculations ─────────────────────────────────────────────
  const dough = useMemo(
    () => calculateDough({ numBalls, ballWeight, hydration, salt, yeastType, yeastPercent }),
    [numBalls, ballWeight, hydration, salt, yeastType, yeastPercent]
  );

  const waterTemp = useMemo(
    () => calculateWaterTemp({ ambientTemp, flourTemp, method, targetTemp }),
    [ambientTemp, flourTemp, method, targetTemp]
  );

  const selectedFlour = FLOURS.find((f) => f.id === selectedFlourId) ?? FLOURS[0];

  function handleFlourSelect(flour: Flour) {
    setSelectedFlourId(flour.id);
    if (flour.id !== "custom") {
      setHydration(flour.recommendedHydration);
    }
  }

  const waterTempColor =
    waterTemp < 0
      ? "text-blue-400"
      : waterTemp > 40
      ? "text-oven-red result-red-glow"
      : "text-oven-gold result-glow";

  return (
    <main className="min-h-dvh bg-oven-black">
      {/* Header */}
      <header className="px-5 pt-10 pb-6 text-center">
        <div className="inline-flex items-center gap-3 mb-1">
          <div className="w-8 h-px bg-oven-red" />
          <span className="text-oven-red text-xs tracking-[0.3em] uppercase font-medium">
            Napoletana
          </span>
          <div className="w-8 h-px bg-oven-red" />
        </div>
        <h1 className="font-display text-5xl font-light italic text-oven-text tracking-wide">
          Pizzalator
        </h1>
        <p className="text-oven-secondary text-xs mt-2 tracking-widest uppercase">
          Calculadora de masa
        </p>
      </header>

      <div className="px-4 pb-16 max-w-lg mx-auto space-y-6">

        {/* ── DOUGH CALCULATOR ── */}
        <section className="bg-oven-card rounded-2xl border border-oven-border overflow-hidden">
          <div className="px-5 pt-5 pb-4 border-b border-oven-border">
            <SectionTitle>Calculadora de masa</SectionTitle>
            <p className="text-oven-secondary text-xs mt-1 tracking-wide">
              Basada en el Disciplinare AVPN
            </p>
          </div>

          {/* Flour selector */}
          <div className="px-5 pt-4">
            <p className="text-xs font-medium tracking-widest uppercase text-oven-secondary mb-2">
              Harina
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
              {FLOURS.map((f) => (
                <FlourPill
                  key={f.id}
                  flour={f}
                  selected={f.id === selectedFlourId}
                  onClick={() => handleFlourSelect(f)}
                />
              ))}
            </div>
            {selectedFlour.id !== "custom" && (
              <div className="mt-2 flex gap-4 text-xs text-oven-secondary/70">
                <span>Tipo {selectedFlour.type}</span>
                <span>W {selectedFlour.wStrength}</span>
                <span>Absorción {selectedFlour.absorptionRange}</span>
              </div>
            )}
          </div>

          {/* Inputs */}
          <div className="px-5 pt-4 pb-5 grid grid-cols-2 gap-4">
            <NumInput
              label="Bollos"
              value={numBalls}
              onChange={setNumBalls}
              min={1}
              max={50}
            />
            <NumInput
              label="Peso por bollo"
              value={ballWeight}
              onChange={setBallWeight}
              min={150}
              max={400}
              unit="g"
            />
            <NumInput
              label="Hidratación"
              value={hydration}
              onChange={setHydration}
              min={50}
              max={80}
              step={0.5}
              unit="%"
              hint="55–62% AVPN"
            />
            <NumInput
              label="Sal"
              value={salt}
              onChange={setSalt}
              min={1}
              max={5}
              step={0.1}
              unit="%"
              hint="2.2–3.75% AVPN"
            />

            {/* Yeast type toggle */}
            <div className="col-span-2 flex flex-col gap-1">
              <p className="text-xs font-medium tracking-widest uppercase text-oven-secondary">
                Levadura
              </p>
              <div className="flex rounded-lg overflow-hidden border border-oven-border">
                <button
                  onClick={() => {
                    setYeastType("fresh");
                    setYeastPercent(0.08);
                  }}
                  className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                    yeastType === "fresh"
                      ? "bg-oven-red text-white"
                      : "bg-transparent text-oven-secondary"
                  }`}
                >
                  Fresca
                </button>
                <button
                  onClick={() => {
                    setYeastType("dry");
                    setYeastPercent(0.027);
                  }}
                  className={`flex-1 py-2.5 text-sm font-medium transition-colors border-l border-oven-border ${
                    yeastType === "dry"
                      ? "bg-oven-red text-white"
                      : "bg-transparent text-oven-secondary"
                  }`}
                >
                  Seca
                </button>
              </div>
            </div>

            <div className="col-span-2">
              <NumInput
                label="Porcentaje de levadura"
                value={yeastPercent}
                onChange={setYeastPercent}
                min={0.001}
                max={0.5}
                step={0.001}
                unit="%"
                hint={yeastType === "fresh" ? "0.006–0.18% AVPN" : "≈ 1/3 de la fresca"}
              />
            </div>
          </div>

          {/* Results */}
          <div className="mx-5 mb-5 rounded-xl bg-oven-black border border-oven-border px-5 pt-2 pb-1">
            <div className="pt-3 pb-1">
              <p className="text-xs font-medium tracking-widest uppercase text-oven-secondary mb-1">
                Para {numBalls} {numBalls === 1 ? "bollo" : "bollos"} de {ballWeight}g
              </p>
            </div>
            <ResultRow label="Harina" value={dough.flour} unit="g" delay={0} />
            <ResultRow label="Agua" value={dough.water} unit="g" delay={50} />
            <ResultRow label="Sal" value={dough.salt} unit="g" delay={100} />
            <ResultRow
              label={`Levadura ${yeastType === "fresh" ? "fresca" : "seca"}`}
              value={dough.yeast}
              unit="g"
              delay={150}
            />
            <ResultRow
              label="Masa total"
              value={dough.totalDough}
              unit="g"
              highlight
              delay={200}
            />
          </div>
        </section>

        {/* ── WATER TEMPERATURE ── */}
        <section className="bg-oven-card rounded-2xl border border-oven-border overflow-hidden">
          <div className="px-5 pt-5 pb-4 border-b border-oven-border">
            <SectionTitle>Temperatura del agua</SectionTitle>
            <p className="text-oven-secondary text-xs mt-1 tracking-wide">
              Fórmula base 72 — objetivo {targetTemp}°C
            </p>
          </div>

          {/* Method selector */}
          <div className="px-5 pt-4">
            <p className="text-xs font-medium tracking-widest uppercase text-oven-secondary mb-2">
              Método de amasado
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.entries(KNEADING_METHODS) as [KneadingMethod, { label: string; friction: number }][]).map(
                ([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setMethod(key)}
                    className={`py-2.5 px-3 rounded-lg text-sm font-medium border transition-all ${
                      method === key
                        ? "bg-oven-red border-oven-red text-white"
                        : "bg-transparent border-oven-border text-oven-secondary hover:border-oven-gold hover:text-oven-text"
                    }`}
                  >
                    <span>{val.label}</span>
                    <span className="block text-xs opacity-60 mt-0.5">
                      TF {val.friction}°C
                    </span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Inputs */}
          <div className="px-5 pt-4 pb-5 grid grid-cols-2 gap-4">
            <NumInput
              label="Temp. ambiente"
              value={ambientTemp}
              onChange={setAmbientTemp}
              min={0}
              max={50}
              unit="°C"
            />
            <NumInput
              label="Temp. harina"
              value={flourTemp}
              onChange={setFlourTemp}
              min={0}
              max={50}
              unit="°C"
            />
            <div className="col-span-2">
              <NumInput
                label="Temp. objetivo de masa"
                value={targetTemp}
                onChange={setTargetTemp}
                min={20}
                max={28}
                step={0.5}
                unit="°C"
                hint="22–26°C AVPN · ideal 24°C"
              />
            </div>
          </div>

          {/* Result */}
          <div className="mx-5 mb-5 rounded-xl bg-oven-black border border-oven-border px-5 py-4">
            <p className="text-xs font-medium tracking-widest uppercase text-oven-secondary mb-3">
              Temperatura del agua
            </p>
            <div className="flex items-baseline gap-2">
              <span className={`font-mono text-6xl font-semibold ${waterTempColor}`}>
                {waterTemp}
              </span>
              <span className="text-oven-secondary text-xl font-mono">°C</span>
            </div>
            {waterTemp < 4 && (
              <p className="text-blue-400 text-xs mt-2">
                Muy fría — considera enfriar el agua con hielo
              </p>
            )}
            {waterTemp > 38 && (
              <p className="text-oven-red text-xs mt-2">
                Muy caliente — puede matar la levadura (&gt;40°C)
              </p>
            )}
            <p className="text-oven-secondary/50 text-xs mt-3 font-mono">
              {targetTemp}×3 − {ambientTemp} − {flourTemp} − {KNEADING_METHODS[method].friction} = {waterTemp}°C
            </p>
          </div>
        </section>

        <footer className="text-center text-oven-secondary/40 text-xs tracking-widest pt-2">
          AVPN · Vera Pizza Napoletana
        </footer>
      </div>
    </main>
  );
}
