import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Bug,
  ChevronDown,
  CircleDot,
  Clock3,
  Globe2,
  Radar,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Siren,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar as RadarShape,
  RadarChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  assetExposure,
  hotspots,
  metrics,
  postureRadar,
  riskTrend,
  severityDistribution,
  threatCategories,
  timeline,
  type Hotspot,
} from "@/data/mock";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ChartLegend, ChartTooltip } from "@/components/charts/ChartBits";
import { ScoreRing } from "@/components/charts/ScoreRing";
import { Sparkline } from "@/components/charts/Sparkline";
import { ThreatMap } from "@/components/charts/ThreatMap";
import {
  Badge,
  Button,
  ButtonLink,
  Panel,
  PanelHeader,
  Progress,
  Segmented,
  Tooltip,
  useToast,
} from "@/components/ui";
import { cn, severityTone, timeAgo, toneStroke } from "@/lib/utils";

const metricIcons = {
  assets: Boxes,
  vuln: Bug,
  critical: ShieldAlert,
  incident: Siren,
} as const;

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 + i * 0.055,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function Dashboard() {
  const toast = useToast();
  const [range, setRange] = useState<"24h" | "7d" | "30d">("24h");
  const [syncing, setSyncing] = useState(false);
  const [syncLabel, setSyncLabel] = useState("12s ago");
  const [selected, setSelected] = useState<Hotspot | null>(null);
  const [expanded, setExpanded] = useState<string | null>("ev-1");

  const date = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    [],
  );

  const totalThreats = hotspots.reduce((a, h) => a + h.count, 0);
  const topHotspots = [...hotspots]
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const runSync = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setSyncLabel("just now");
      toast({
        title: "Intelligence synchronization complete",
        description:
          "14 feeds reconciled · 2,481 new indicators · 0 conflicts.",
        tone: "success",
      });
    }, 1600);
  };

  return (
    <div className="space-y-4">
      {/* Command center header */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate="show"
        custom={0}
        className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-md border border-success/20 bg-success/[0.06] px-2 py-0.5 text-[10.5px] font-medium text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
              System operational
            </span>
            <span className="hidden text-[11px] text-secondary sm:inline">
              {date}
            </span>
          </div>
          <h2 className="mt-2.5 text-[26px] font-semibold leading-tight tracking-tight text-primary sm:text-[30px]">
            {greeting()}, <span className="text-gradient">Analyst.</span>
          </h2>
          <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-secondary">
            Your environment is stable. {severityDistribution[0].value} critical
            findings need attention, and 14 incidents are currently open.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2">
            <RefreshCw
              size={12}
              className={cn(
                "text-secondary",
                syncing && "animate-spin text-accent",
              )}
            />
            <span className="text-[11px] text-secondary">
              Last sync{" "}
              <span className="argus-mono text-primary">{syncLabel}</span>
            </span>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={runSync}
            disabled={syncing}
          >
            <Zap
              size={13}
              className={syncing ? "text-accent" : "text-accent"}
            />
            {syncing ? "Synchronizing..." : "Sync intelligence"}
          </Button>
          <ButtonLink
            to="/ip-intelligence"
            variant="primary"
            size="md"
            className="hidden sm:inline-flex"
          >
            New investigation <ArrowUpRight size={13} />
          </ButtonLink>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Security posture hero */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={1}
          className="xl:col-span-7"
        >
          <Panel className="group relative h-full overflow-hidden p-5 sm:p-6">
            <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-accent/[0.07] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 right-0 h-64 w-64 rounded-full bg-iris/[0.08] blur-3xl" />
            <div className="pointer-events-none absolute inset-0 argus-grid-bg opacity-30" />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="argus-label">Security posture</p>
                <h3 className="mt-1.5 text-[17px] font-semibold tracking-tight text-primary">
                  Enterprise risk index
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone="success" dot>
                  Low risk
                </Badge>
                <Tooltip label="Composite of identity, network, endpoint, cloud, data and response">
                  <span className="grid h-6 w-6 place-items-center rounded-md border border-white/10 text-secondary">
                    <ShieldCheck size={12} />
                  </span>
                </Tooltip>
              </div>
            </div>

            <div className="relative mt-4 flex flex-col items-center gap-7 sm:flex-row sm:items-center sm:gap-8">
              <div className="relative shrink-0">
                <div className="absolute inset-4 rounded-full bg-accent/10 blur-2xl" />
                <ScoreRing value={87} size={196} stroke={11} />
                <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-success/25 bg-[#0A1420] px-2 py-0.5">
                  <TrendingUp size={10} className="text-success" />
                  <span className="argus-mono text-[10px] font-medium text-success">
                    +6.4%
                  </span>
                  <span className="text-[9.5px] text-secondary">
                    vs last week
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-3">
                {[
                  {
                    label: "Identity posture",
                    value: 92,
                    tone: "accent" as const,
                    icon: CircleDot,
                  },
                  {
                    label: "Endpoint coverage",
                    value: 88,
                    tone: "iris" as const,
                    icon: ShieldCheck,
                  },
                  {
                    label: "Patch compliance",
                    value: 76,
                    tone: "warning" as const,
                    icon: Bug,
                  },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="mb-1.5 flex items-center gap-2">
                      <s.icon size={12} className="text-secondary" />
                      <span className="text-[11.5px] text-secondary">
                        {s.label}
                      </span>
                      <span className="argus-mono ml-auto text-[11.5px] font-medium text-primary">
                        {s.value}
                        <span className="text-secondary">/100</span>
                      </span>
                    </div>
                    <Progress value={s.value} tone={s.tone} height={4} />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-4">
              {[
                {
                  label: "MTTD",
                  value: "4m 12s",
                  delta: "−18%",
                  tone: "success" as const,
                },
                {
                  label: "MTTR",
                  value: "22m",
                  delta: "−9%",
                  tone: "success" as const,
                },
                {
                  label: "Coverage",
                  value: "98.2%",
                  delta: "+1.1%",
                  tone: "success" as const,
                },
              ].map((s) => (
                <div key={s.label}>
                  <p className="argus-label text-[9.5px]">{s.label}</p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="argus-mono text-[15px] font-semibold text-primary">
                      {s.value}
                    </span>
                    <span className="text-[10px] text-success">{s.delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </motion.div>

        {/* Risk trend */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={2}
          className="xl:col-span-5"
        >
          <Panel className="flex h-full flex-col p-5">
            <PanelHeader
              title="Risk trend"
              subtitle="Composite exposure across the estate"
              action={
                <Segmented
                  size="sm"
                  value={range}
                  onChange={setRange}
                  options={[
                    { value: "24h", label: "24h" },
                    { value: "7d", label: "7d" },
                    { value: "30d", label: "30d" },
                  ]}
                />
              }
            />
            <div className="mt-4 flex items-baseline gap-2">
              <span className="argus-mono text-[28px] font-semibold leading-none text-primary">
                41
              </span>
              <span className="flex items-center gap-1 text-[11px] text-success">
                <TrendingDown size={11} /> 8.2% this period
              </span>
            </div>

            <div className="mt-3 h-[168px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={riskTrend}
                  margin={{ top: 6, right: 6, left: -22, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#35D5F2" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#35D5F2" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="rgba(132,147,168,0.09)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#8493A8", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    dy={6}
                  />
                  <YAxis
                    tick={{ fill: "#8493A8", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                    width={40}
                  />
                  <RTooltip
                    content={<ChartTooltip formatter={(v) => `${v} risk`} />}
                    cursor={{ stroke: "rgba(53,213,242,0.25)", strokeWidth: 1 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="baseline"
                    stroke="#8493A8"
                    strokeDasharray="3 4"
                    strokeWidth={1}
                    fill="transparent"
                    name="Baseline"
                  />
                  <Area
                    type="monotone"
                    dataKey="risk"
                    stroke="#35D5F2"
                    strokeWidth={2}
                    fill="url(#riskFill)"
                    name="Risk"
                    animationDuration={1100}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3">
              <ChartLegend
                items={[
                  { label: "Current", color: "#35D5F2" },
                  { label: "Baseline", color: "#8493A8" },
                ]}
              />
              <span className="text-[10px] text-secondary">
                <span className="argus-mono text-primary">64</span> target
              </span>
            </div>
          </Panel>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:col-span-12 xl:grid-cols-4">
          {metrics.map((m, i) => {
            const Icon = metricIcons[m.icon];
            return (
              <motion.div
                key={m.label}
                variants={fade}
                initial="hidden"
                animate="show"
                custom={3 + i}
              >
                <Panel hover className="group h-full p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid h-7 w-7 place-items-center rounded-lg border",
                          m.tone === "critical" &&
                            "border-critical/20 bg-critical/10 text-critical",
                          m.tone === "warning" &&
                            "border-warning/20 bg-warning/10 text-warning",
                          m.tone === "accent" &&
                            "border-accent/20 bg-accent/10 text-accent",
                          m.tone === "iris" &&
                            "border-iris/20 bg-iris/10 text-iris",
                        )}
                      >
                        <Icon size={13} />
                      </span>
                      <span className="text-[11.5px] font-medium text-secondary">
                        {m.label}
                      </span>
                    </div>
                    <Tooltip label="Simulated telemetry">
                      <span className="text-secondary/50 transition-colors group-hover:text-secondary">
                        <ArrowUpRight size={13} />
                      </span>
                    </Tooltip>
                  </div>

                  <div className="mt-3.5 flex items-end justify-between gap-2">
                    <div>
                      <div className="argus-mono text-[26px] font-semibold leading-none tracking-tight text-primary">
                        <AnimatedNumber
                          value={Number(m.value.replace(/,/g, ""))}
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-1.5">
                        {m.positive ? (
                          <TrendingUp size={11} className="text-success" />
                        ) : (
                          <TrendingUp size={11} className="text-warning" />
                        )}
                        <span
                          className={cn(
                            "text-[10.5px] font-medium",
                            m.positive ? "text-success" : "text-warning",
                          )}
                        >
                          {m.delta}
                        </span>
                        <span className="text-[10px] text-secondary/70">
                          vs prev 24h
                        </span>
                      </div>
                    </div>
                    <div className="opacity-80 transition-opacity group-hover:opacity-100">
                      <Sparkline
                        data={m.spark}
                        color={toneStroke[m.tone]}
                        width={84}
                        height={34}
                      />
                    </div>
                  </div>
                </Panel>
              </motion.div>
            );
          })}
        </div>

        {/* Threat map */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={7}
          className="xl:col-span-8"
        >
          <Panel className="h-full p-5">
            <PanelHeader
              title="Global threat activity"
              subtitle="Simulated telemetry · 2,477 events across 14 hotspots"
              icon={<Globe2 size={14} />}
              action={
                <div className="hidden items-center gap-2 sm:flex">
                  <Badge tone="critical" dot>
                    Elevated
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelected(null)}
                  >
                    Reset view
                  </Button>
                </div>
              }
            />
            <div className="mt-3">
              <ThreatMap
                hotspots={hotspots}
                selected={selected?.id}
                onSelect={setSelected}
              />
            </div>
            <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.06] pt-3 sm:flex-row sm:items-center sm:justify-between">
              <ChartLegend
                items={threatCategories.slice(0, 3).map((c) => ({
                  label: c.name,
                  color: c.color,
                }))}
              />
              <span className="text-[10.5px] text-secondary">
                {selected ? (
                  <span className="text-primary">
                    {selected.city}:{" "}
                    <span className="argus-mono">{selected.count}</span> events
                    · {selected.category}
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Radar size={11} className="text-accent" /> Hover a hotspot
                    to inspect
                  </span>
                )}
              </span>
            </div>
          </Panel>
        </motion.div>

        {/* Right rail: categories + hotspots */}
        <div className="flex flex-col gap-4 xl:col-span-4">
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={8}
          >
            <Panel className="p-5">
              <PanelHeader
                title="Threat category breakdown"
                subtitle="Share of observed activity"
              />
              <div className="mt-2 flex items-center gap-3">
                <div className="relative h-[112px] w-[112px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={threatCategories}
                        dataKey="value"
                        innerRadius={38}
                        outerRadius={52}
                        paddingAngle={2}
                        stroke="none"
                        startAngle={90}
                        endAngle={-270}
                      >
                        {threatCategories.map((c) => (
                          <Cell key={c.name} fill={c.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="argus-mono text-[18px] font-semibold leading-none text-primary">
                      {totalThreats.toLocaleString()}
                    </span>
                    <span className="mt-0.5 text-[8.5px] uppercase tracking-wider text-secondary">
                      events
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  {threatCategories.map((c) => (
                    <div key={c.name} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: c.color }}
                      />
                      <span className="truncate text-[11px] text-secondary">
                        {c.name}
                      </span>
                      <span className="argus-mono ml-auto text-[11px] font-medium text-primary">
                        {c.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>
          </motion.div>

          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            custom={9}
            className="flex-1"
          >
            <Panel className="flex h-full flex-col p-5">
              <PanelHeader
                title="Top targeted regions"
                subtitle="By observed event volume"
                action={
                  <Link
                    to="/threat-intelligence"
                    className="text-[11px] font-medium text-accent hover:underline"
                  >
                    View all
                  </Link>
                }
              />
              <ul className="mt-3 space-y-2.5">
                {topHotspots.map((h, i) => (
                  <li key={h.id}>
                    <button
                      onClick={() => setSelected(h)}
                      className="group flex w-full items-center gap-3 rounded-lg px-1 py-1 text-left transition-colors hover:bg-white/[0.03]"
                    >
                      <span className="argus-mono w-4 text-[10px] text-secondary/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-[11.5px] font-medium text-primary">
                            {h.city}
                            <span className="ml-1 text-[10px] font-normal text-secondary">
                              {h.country}
                            </span>
                          </span>
                          <span className="argus-mono text-[11px] text-primary">
                            {h.count}
                          </span>
                        </div>
                        <div className="mt-1">
                          <Progress
                            value={(h.count / topHotspots[0].count) * 100}
                            tone={severityTone(h.level)}
                            height={3}
                          />
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={10}
          className="xl:col-span-7"
        >
          <Panel className="flex h-full flex-col p-5">
            <PanelHeader
              title="Security activity"
              subtitle="Streaming event timeline · simulated"
              icon={<Activity size={14} />}
              action={
                <div className="flex items-center gap-1.5 text-[10.5px] text-secondary">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
                  Live
                </div>
              }
            />
            <ol className="mt-4 flex-1">
              {timeline.map((ev, i) => {
                const open = expanded === ev.id;
                const tone = severityTone(ev.severity);
                return (
                  <li
                    key={ev.id}
                    className="relative flex gap-3.5 pb-4 last:pb-0"
                  >
                    {i !== timeline.length - 1 && (
                      <span className="absolute left-[5.5px] top-3 h-full w-px bg-gradient-to-b from-white/[0.12] to-white/[0.03]" />
                    )}
                    <span className="relative z-10 mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center">
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full border-2 border-[#0B1220]",
                          ev.severity === "critical" && "bg-critical",
                          ev.severity === "high" && "bg-warning",
                          ev.severity === "medium" && "bg-accent",
                          ev.severity === "low" && "bg-secondary",
                          ev.severity === "info" && "bg-iris",
                        )}
                      />
                    </span>

                    <div className="min-w-0 flex-1">
                      <button
                        onClick={() => setExpanded(open ? null : ev.id)}
                        className="group flex w-full items-start gap-2 text-left"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[12.5px] font-medium text-primary">
                              {ev.title}
                            </span>
                            <Badge tone={tone} className="capitalize">
                              {ev.severity}
                            </Badge>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-secondary">
                            {ev.source}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="argus-mono text-[10.5px] text-secondary/80">
                            {ev.time}
                          </span>
                          <ChevronDown
                            size={13}
                            className={cn(
                              "text-secondary transition-transform duration-200",
                              open && "rotate-180 text-accent",
                            )}
                          />
                        </div>
                      </button>

                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="rounded border border-white/[0.07] bg-white/[0.03] px-1.5 py-px text-[9.5px] text-secondary">
                          {ev.category}
                        </span>
                        <span className="text-[9.5px] text-secondary/60">
                          {timeAgo(ev.minutes)}
                        </span>
                      </div>

                      <motion.div
                        initial={false}
                        animate={{
                          height: open ? "auto" : 0,
                          opacity: open ? 1 : 0,
                          marginTop: open ? 8 : 0,
                        }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                          <p className="text-[11.5px] leading-relaxed text-secondary">
                            {ev.detail}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {ev.tags.map((t) => (
                              <span
                                key={t}
                                className="rounded border border-accent/15 bg-accent/[0.06] px-1.5 py-px font-mono text-[9.5px] text-accent/90"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
              <span className="text-[10.5px] text-secondary">
                Showing <span className="argus-mono text-primary">7</span> of
                128 events
              </span>
              <ButtonLink to="/activity" variant="ghost" size="sm">
                Open activity log <ArrowRight size={11} />
              </ButtonLink>
            </div>
          </Panel>
        </motion.div>

        {/* Analytics */}
        <motion.div
          variants={fade}
          initial="hidden"
          animate="show"
          custom={11}
          className="xl:col-span-5"
        >
          <div className="flex h-full flex-col gap-4">
            <Panel className="p-5">
              <PanelHeader
                title="Vulnerability severity"
                subtitle="1,284 active findings"
                action={
                  <Link
                    to="/vulnerabilities"
                    className="text-[11px] font-medium text-accent hover:underline"
                  >
                    Open center
                  </Link>
                }
              />
              <div className="mt-3 flex items-center gap-4">
                <div className="relative h-[132px] w-[132px] shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityDistribution}
                        dataKey="value"
                        innerRadius={44}
                        outerRadius={62}
                        paddingAngle={3}
                        stroke="none"
                        startAngle={90}
                        endAngle={-270}
                      >
                        {severityDistribution.map((s) => (
                          <Cell key={s.name} fill={s.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="argus-mono text-[20px] font-semibold leading-none text-primary">
                      37
                    </span>
                    <span className="mt-0.5 text-[8.5px] uppercase tracking-wider text-critical">
                      critical
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  {severityDistribution.map((s) => (
                    <div key={s.name} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: s.color }}
                      />
                      <span className="text-[11px] text-secondary">
                        {s.name}
                      </span>
                      <span className="argus-mono ml-auto text-[11px] font-medium text-primary">
                        {s.value}
                      </span>
                      <div className="w-10">
                        <Progress
                          value={(s.value / 612) * 100}
                          tone={severityTone(s.name)}
                          height={3}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Panel>

            <Panel className="flex-1 p-5">
              <PanelHeader
                title="Asset exposure"
                subtitle="Distribution across trust boundaries"
                icon={<Boxes size={14} />}
              />
              <div className="mt-4 space-y-3">
                {assetExposure.map((a) => (
                  <div key={a.name}>
                    <div className="mb-1.5 flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-2 text-secondary">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: a.color }}
                        />
                        {a.name}
                      </span>
                      <span className="argus-mono text-primary">
                        {a.value}%
                      </span>
                    </div>
                    <Progress
                      value={a.value}
                      tone={severityTone(
                        a.name === "Internet-facing"
                          ? "critical"
                          : a.name === "Partner"
                            ? "warning"
                            : a.name === "Isolated"
                              ? "iris"
                              : "accent",
                      )}
                      height={4}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <Clock3 size={12} className="shrink-0 text-secondary" />
                <p className="text-[10.5px] leading-relaxed text-secondary">
                  Exposure model refreshed{" "}
                  <span className="text-primary">12s ago</span> from cloud,
                  endpoint and network sources.
                </p>
              </div>
            </Panel>

            <Panel className="p-5">
              <PanelHeader
                title="Posture comparison"
                subtitle="Current quarter vs previous"
                icon={<ShieldCheck size={14} />}
              />
              <div className="mt-1 h-[186px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={postureRadar} outerRadius="70%">
                    <PolarGrid stroke="rgba(132,147,168,0.14)" />
                    <PolarAngleAxis
                      dataKey="axis"
                      tick={{ fill: "#8493A8", fontSize: 9.5 }}
                    />
                    <PolarRadiusAxis
                      domain={[0, 100]}
                      tick={false}
                      axisLine={false}
                    />
                    <RadarShape
                      name="Previous"
                      dataKey="previous"
                      stroke="#8493A8"
                      fill="#8493A8"
                      fillOpacity={0.07}
                      strokeDasharray="3 3"
                      strokeWidth={1.2}
                    />
                    <RadarShape
                      name="Current"
                      dataKey="current"
                      stroke="#35D5F2"
                      fill="#35D5F2"
                      fillOpacity={0.16}
                      strokeWidth={1.8}
                      animationDuration={1100}
                    />
                    <RTooltip
                      content={<ChartTooltip formatter={(v) => `${v}/100`} />}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-1">
                <ChartLegend
                  items={[
                    { label: "Current", color: "#35D5F2" },
                    { label: "Previous", color: "#8493A8" },
                  ]}
                />
              </div>
            </Panel>
          </div>
        </motion.div>
      </div>

      <p className="pb-2 text-center text-[10px] text-secondary/50">
        All metrics, maps and events shown are simulated for demonstration
        purposes.
      </p>
    <p>
      





    </p>









    </div>
    
  );
}
