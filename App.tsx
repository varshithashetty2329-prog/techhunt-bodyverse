import { useMemo, useState } from 'react';
import {
  Activity,
  Armchair,
  Brain,
  Droplets,
  Footprints,
  Moon,
  RotateCcw,
  Target,
  Utensils,
} from 'lucide-react';
import BodyFigure from '@/components/BodyFigure';
import {
  computeScores,
  DEFAULT_METRICS,
  METRIC_CONFIG,
  overallScore,
  REGIONS,
  scoreBand,
} from '@/scoring.js';

type Metrics = typeof DEFAULT_METRICS;
type Scores = Record<string, number>;

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  moon: Moon,
  footprints: Footprints,
  droplets: Droplets,
  utensils: Utensils,
  armchair: Armchair,
  brain: Brain,
  target: Target,
};

export default function App() {
  const [metrics, setMetrics] = useState<Metrics>({ ...DEFAULT_METRICS });
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const scores: Scores = useMemo(() => computeScores(metrics), [metrics]);
  const overall = overallScore(scores);
  const overallBand = scoreBand(overall);

  const active = selectedRegion ? REGIONS.find((r) => r.id === selectedRegion) : null;
  const activeScore = active ? scores[active.id] : null;
  const activeBand = active ? scoreBand(scores[active.id]) : null;

  const setMetric = (key: keyof Metrics, value: number) =>
    setMetrics((m) => ({ ...m, [key]: value }) as Metrics);

  const trackBackground = (pct: number) =>
    `linear-gradient(to right, #edca6e 0%, #e5b23e ${pct}%, rgba(255,255,255,0.15) ${pct}%)`;

  return (
    <div className="min-h-screen bg-navy-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-navy-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-crimson-600 shadow-lg shadow-crimson-900/40">
              <Activity className="h-6 w-6 text-white" />
            </span>
            <div>
              <h1 className="font-display text-xl sm:text-2xl tracking-wide text-gold-300 leading-tight">
                BODYVERSE TWIN
              </h1>
              <p className="text-xs text-navy-200/80 tracking-widest uppercase">
                Human Digital Twin · Team Tech Hunt
              </p>
            </div>
          </div>
          <button
            onClick={() => setMetrics(DEFAULT_METRICS)}
            className="inline-flex items-center gap-2 rounded-lg border border-gold-500/40 px-3 py-2 text-sm font-semibold text-gold-300 hover:bg-gold-500/10 hover:border-gold-400 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Reset demo
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* LEFT: body figure */}
        <section className="rounded-2xl border border-white/10 bg-navy-900/60 p-6">
          <div className="flex items-baseline justify-between mb-2">
            <h2 className="font-display text-lg text-white">Your Twin</h2>
            <span className="text-xs uppercase tracking-widest text-navy-200/70">
              Tap a region
            </span>
          </div>
          <BodyFigure
            scores={scores}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
          />
          <div className="mt-4 flex items-center justify-center gap-6 text-xs text-navy-100">
            <Legend color="#25a75d" label="70-100 Strong" />
            <Legend color="#f0b429" label="40-69 Attention" />
            <Legend color="#e04a5c" label="0-39 At risk" />
          </div>

          {active && (
            <div
              className="mt-4 rounded-xl border p-4"
              style={{ borderColor: activeBand!.color, background: 'rgba(255,255,255,0.04)' }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-md text-gold-300">{active.name}</h3>
                <span className="font-bold" style={{ color: activeBand!.color }}>
                  {activeScore}/100 · {activeBand!.label}
                </span>
              </div>
              <p className="text-sm text-navy-100 mt-1">{active.description}</p>
            </div>
          )}
        </section>

        {/* RIGHT: sliders */}
        <section className="space-y-6">
          {/* Overall score card */}
          <div className="rounded-2xl border border-white/10 bg-navy-900/60 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg text-white">Overall Vitals</h2>
                <p className="text-xs text-navy-200/70 uppercase tracking-widest mt-1">
                  Weighted across all six systems
                </p>
              </div>
              <div className="text-right">
                <span
                  className="font-display text-4xl"
                  style={{ color: overallBand.color }}
                >
                  {overall}
                </span>
                <p className="text-xs" style={{ color: overallBand.color }}>
                  {overallBand.label}
                </p>
              </div>
            </div>
            <div className="mt-3 h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${overall}%`,
                  background: `linear-gradient(to right, ${overallBand.color}, ${overallBand.color}cc)`,
                }}
              />
            </div>
          </div>

          {/* Region cards */}
          <div className="grid grid-cols-2 gap-3">
            {REGIONS.map((region) => {
              const score = scores[region.id];
              const band = scoreBand(score);
              return (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id)}
                  className={`text-left rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                    selectedRegion === region.id
                      ? 'border-gold-400 bg-navy-800'
                      : 'border-white/10 bg-navy-900/60 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">{region.name}</span>
                    <span
                      className="font-display text-lg"
                      style={{ color: band.color }}
                    >
                      {score}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${score}%`, background: band.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sliders */}
          <div className="rounded-2xl border border-white/10 bg-navy-900/60 p-6">
            <h2 className="font-display text-lg text-white mb-1">Daily Habits</h2>
            <p className="text-xs text-navy-200/70 uppercase tracking-widest mb-5">
              Move a slider to update your twin instantly
            </p>
            <div className="space-y-5">
              {METRIC_CONFIG.map((m) => {
                const Icon = ICONS[m.icon];
                const value = metrics[m.key as keyof Metrics];
                const pct = ((value - m.min) / (m.max - m.min)) * 100;
                return (
                  <div key={m.key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-navy-100">
                        {Icon && <Icon className="h-4 w-4 text-gold-400" />}
                        {m.label}
                      </span>
                      <span className="text-sm font-bold text-gold-300 tabular-nums">
                        {m.key === 'waterLitres' ? value.toFixed(1) : value} {m.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={m.min}
                      max={m.max}
                      step={m.step}
                      value={value}
                      onChange={(e) => setMetric(m.key as keyof Metrics, Number(e.target.value))}
                      style={{ background: trackBackground(pct) }}
                      className="w-full"
                      aria-label={m.label}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-6 pb-8 text-center text-xs text-navy-200/50">
        Bodyverse Twin — a Human Digital Twin demo by Team Tech Hunt. Scores update live as you move
        the sliders.
      </footer>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
