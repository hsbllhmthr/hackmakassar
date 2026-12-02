import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/cn";

type StageStatus = "completed" | "ongoing" | "upcoming";

interface TimelineStage {
  id: string;
  date: string;
  step: string;
  title: string;
  label: string;
  description: string;
  /** Awal tahap dalam WITA (UTC+8) */
  startMs: number;
  /** Akhir tahap dalam WITA (UTC+8) */
  endMs: number;
}

interface TimelinePhaseGroup {
  id: string;
  dateRange: string;
  title: string;
  location: string;
  stages: readonly TimelineStage[];
}

const TIMELINE_GROUPS: readonly TimelinePhaseGroup[] = [
  {
    id: "seleksi-daring",
    dateRange: "01 - 17 Des",
    title: "Seleksi Daring",
    location: "Online · Seluruh Sulawesi Selatan",
    stages: [
      {
        id: "open-registration",
        date: "1–14 Desember 2026",
        step: "Tahap 01",
        title: "Open Registration",
        label: "Online",
        description:
          "Pendaftaran dibuka. Peserta mengumpulkan proposal ide dan rancangan arsitektur sistem.",
        startMs: Date.parse("2026-12-01T00:00:00+08:00"),
        endMs: Date.parse("2026-12-14T23:59:59+08:00"),
      },
      {
        id: "curation",
        date: "15–16 Desember 2026",
        step: "Tahap 02",
        title: "Curation",
        label: "Online",
        description:
          "Kurator gabungan menyeleksi berkas dan menilai kelayakan teknis serta dampak.",
        startMs: Date.parse("2026-12-15T00:00:00+08:00"),
        endMs: Date.parse("2026-12-16T23:59:59+08:00"),
      },
      {
        id: "finalist-announcement",
        date: "17 Desember 2026",
        step: "Tahap 03",
        title: "Finalist Announcement",
        label: "Online",
        description:
          "Pengumuman 10 tim finalis yang melaju ke babak final sprint hackathon.",
        startMs: Date.parse("2026-12-17T00:00:00+08:00"),
        endMs: Date.parse("2026-12-17T23:59:59+08:00"),
      },
    ],
  },
  {
    id: "babak-final",
    dateRange: "19 - 20 Des",
    title: "Babak Final",
    location: "Offline · Makassar Government Center (MGC)",
    stages: [
      {
        id: "enablement-mentoring",
        date: "19 Desember 2026",
        step: "Tahap 04",
        title: "Enablement & Pre-Hack Mentoring",
        label: "Offline",
        description:
          "Finalis menghadiri DevFest Makassar 2026 sebagai pembekalan teknis sebelum sesi sprint day.",
        startMs: Date.parse("2026-12-19T00:00:00+08:00"),
        endMs: Date.parse("2026-12-19T23:59:59+08:00"),
      },
      {
        id: "offline-sprint",
        date: "20 Desember 2026",
        step: "Tahap 05",
        title: "Offline Sprint",
        label: "Offline · MGC",
        description:
          "Coding sprint sehari penuh, dengan sesi Checkpoint Validation bersama mentor teknis GDG Makassar dan mentor kebijakan Dinas Kominfo.",
        startMs: Date.parse("2026-12-20T00:00:00+08:00"),
        endMs: Date.parse("2026-12-20T17:59:59+08:00"),
      },
      {
        id: "final-pitching",
        date: "20 Desember 2026",
        step: "Tahap 06",
        title: "Final Pitching & Awarding Night",
        label: "Offline · MGC",
        description:
          "Code freeze, live product demo di hadapan dewan juri, dan pengumuman pemenang.",
        startMs: Date.parse("2026-12-20T18:00:00+08:00"),
        endMs: Date.parse("2026-12-20T23:59:59+08:00"),
      },
    ],
  },
];

function getStageStatus(stage: TimelineStage, nowMs: number): StageStatus {
  if (nowMs > stage.endMs) return "completed";
  if (nowMs >= stage.startMs) return "ongoing";
  return "upcoming";
}

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useScrollReveal(sectionRef, { stagger: 0.05 });

  useEffect(() => {
    const syncTime = () => setNowMs(Date.now());
    const intervalId = window.setInterval(syncTime, 30_000);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncTime();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="border-t border-border/70 bg-surface-card py-16 lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0">
        <SectionEyebrow data-reveal>Timeline</SectionEyebrow>

        <div className="mt-10 space-y-14 lg:mt-12 lg:space-y-16">
          {TIMELINE_GROUPS.map((group, groupIndex) => {
            const isGroupCompleted = group.stages.every(
              (stage) => getStageStatus(stage, nowMs) === "completed",
            );

            return (
              <div
                key={group.id}
                className={
                  groupIndex > 0
                    ? "grid grid-cols-1 gap-8 border-t border-border pt-14 lg:grid-cols-12 lg:gap-10 lg:pt-16"
                    : "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
                }
              >
                {/* Kolom kiri sticky: rentang tanggal, fase, dan lokasi */}
                <div className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
                  <div
                    data-reveal
                    className="flex flex-wrap items-center gap-2"
                  >
                    <p
                      className={cn(
                        "font-mono text-[13px] font-semibold tracking-tight tabular-nums",
                        isGroupCompleted
                          ? "text-ink-muted line-through decoration-ink-muted/60"
                          : "text-brand-blue",
                      )}
                    >
                      {group.dateRange}
                    </p>

                    {isGroupCompleted && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/30 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        <Check className="h-3 w-3" aria-hidden="true" />
                        Selesai
                      </span>
                    )}
                  </div>

                  <h2
                    data-reveal
                    className="mt-1.5 text-[24px] font-bold leading-tight tracking-[-0.02em] text-ink-charcoal sm:text-[26px]"
                  >
                    {group.title}
                  </h2>

                  <p
                    data-reveal
                    className="mt-2 text-[13.5px] leading-snug text-ink-muted"
                  >
                    {group.location}
                  </p>
                </div>

                {/* Kolom kanan: daftar tahapan dipisahkan garis tipis */}
                <ol
                  aria-label={`Timeline fase ${group.title} Makassar Hackathon 2026`}
                  className="divide-y divide-border lg:col-span-9"
                >
                  {group.stages.map((stage, stageIndex) => {
                    const status = getStageStatus(stage, nowMs);
                    const isCompleted = status === "completed";
                    const isOngoing = status === "ongoing";

                    return (
                      <li
                        key={stage.id}
                        data-reveal
                        aria-current={isOngoing ? "step" : undefined}
                        className={cn(
                          "flex flex-col gap-3 transition-opacity duration-200 sm:flex-row sm:items-start sm:gap-8 lg:gap-10",
                          stageIndex === 0
                            ? "pb-8 pt-0 sm:pb-9"
                            : "py-8 sm:py-9",
                          isCompleted && "opacity-70",
                        )}
                      >
                        {/* Tanggal lengkap & nomor tahap */}
                        <div className="flex shrink-0 items-baseline gap-3 sm:w-[205px] sm:flex-col sm:gap-1 lg:w-[230px]">
                          <time
                            className={cn(
                              "font-mono text-[14px] font-semibold leading-snug tabular-nums sm:text-[14.5px]",
                              isCompleted
                                ? "text-ink-muted line-through decoration-ink-muted/60"
                                : "text-brand-blue",
                            )}
                          >
                            {stage.date}
                          </time>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] leading-snug text-ink-muted">
                            {isCompleted && (
                              <Check
                                className="h-3.5 w-3.5 text-emerald-600"
                                aria-hidden="true"
                              />
                            )}
                            <span>{stage.step}</span>
                          </span>
                        </div>

                        {/* Judul tahap, deskripsi, dan pill status realtime */}
                        <div className="min-w-0 flex-1">
                          <h3
                            className={cn(
                              "text-[19px] font-bold leading-snug tracking-[-0.015em] sm:text-[21px]",
                              isCompleted
                                ? "text-ink-charcoal/75"
                                : "text-ink-charcoal",
                            )}
                          >
                            {stage.title}
                          </h3>

                          <p className="mt-2 max-w-[560px] text-[14.5px] font-normal leading-[1.6] text-ink-muted sm:text-[15px]">
                            {stage.description}
                          </p>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            <span
                              className={cn(
                                "inline-flex items-center rounded-full border bg-transparent px-3.5 py-0.5 text-[12px] font-medium",
                                isCompleted
                                  ? "border-border text-ink-muted"
                                  : "border-brand-blue/45 text-brand-blue",
                              )}
                            >
                              {stage.label}
                            </span>

                            {isOngoing && (
                              <span className="inline-flex items-center gap-2 rounded-full border border-ink-button bg-brand-amber px-3.5 py-0.5 text-[12px] font-semibold text-ink-button">
                                <span
                                  aria-hidden="true"
                                  className="relative flex h-2 w-2"
                                >
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-button/60 motion-reduce:animate-none" />
                                  <span className="relative inline-flex h-2 w-2 rounded-full bg-ink-button" />
                                </span>
                                On Going
                              </span>
                            )}

                            {isCompleted && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-50 px-3.5 py-0.5 text-[12px] font-medium text-emerald-700">
                                <Check
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                Selesai
                              </span>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
