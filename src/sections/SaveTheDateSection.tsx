import { Fragment, useEffect, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// Batas akhir pendaftaran: 15 Desember 2026 17:00:00 WITA (UTC+8)
const REGISTRATION_DEADLINE_MS = new Date("2026-12-15T17:00:00+08:00").getTime();

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdownParts(targetMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

const EVENT_INFOS = [
  {
    id: "pendaftaran",
    icon: "/images/icon-calendar.svg",
    label: "Pendaftaran",
    line1: "04 s.d Tanggal",
    line2: "15 Desember 2026",
  },
  {
    id: "komposisi",
    icon: "/images/icon-team.svg",
    label: "Komposisi",
    line1: "Terdiri dari 2-3 orang",
    line2: "dalam 1 Tim",
  },
  {
    id: "babak-final",
    icon: "/images/icon-final-flag.svg",
    label: "Babak Final",
    line1: "20 Desember 2026, Makassar",
    line2: "Government Center (MGC)",
  },
] as const;

export function SaveTheDateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  const [timeLeft, setTimeLeft] = useState<CountdownParts>(() =>
    getCountdownParts(REGISTRATION_DEADLINE_MS),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdownParts(REGISTRATION_DEADLINE_MS));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const countdownUnits = [
    { id: "day", value: timeLeft.days, label: "Day" },
    { id: "hour", value: timeLeft.hours, label: "Hour" },
    { id: "minute", value: timeLeft.minutes, label: "Minute" },
    { id: "second", value: timeLeft.seconds, label: "Second" },
  ] as const;

  return (
    <section
      id="save-the-date"
      ref={sectionRef}
      className="relative z-10 pb-16 pt-6 text-white lg:pb-[96px] lg:pt-4"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-12">
        <SectionEyebrow data-reveal tone="on-blue">
          Save the date
        </SectionEyebrow>

        <div data-reveal className="mt-5 sm:mt-4 lg:mt-[24px]">
          <div
            role="timer"
            aria-label={`Hitung mundur menuju penutupan pendaftaran: ${timeLeft.days} hari, ${timeLeft.hours} jam, ${timeLeft.minutes} menit, ${timeLeft.seconds} detik`}
            className="grid w-full grid-cols-[1fr_auto_1fr] items-start gap-y-7 sm:flex sm:items-start sm:justify-between"
          >
            {countdownUnits.map((unit, index) => (
              <Fragment key={unit.id}>
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center"
                >
                  <span className="font-mono font-bold leading-none text-white tabular-nums tracking-[0.03em] text-[clamp(3.75rem,18vw,4.75rem)] sm:tracking-[0.04em] sm:text-[clamp(3.25rem,8.5vw,5.25rem)]">
                    {unit.value}
                  </span>
                  <span className="mt-3 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/12 px-4 py-1 text-[12px] font-medium tracking-wide text-white sm:mt-3.5">
                    {unit.label}
                  </span>
                </div>

                {index < countdownUnits.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={
                      index === 1
                        ? "hidden select-none font-mono font-bold leading-none text-white/95 sm:inline sm:text-[clamp(3.25rem,8.5vw,5.25rem)]"
                        : "select-none font-mono font-bold leading-none text-white/95 text-[clamp(3.75rem,18vw,4.75rem)] sm:text-[clamp(3.25rem,8.5vw,5.25rem)]"
                    }
                  >
                    :
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        <div
          id="info-acara"
          data-reveal
          className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 md:flex md:flex-row md:items-start md:justify-between md:gap-8 lg:mt-[48px]"
        >
          {EVENT_INFOS.map((item) => (
            <div
              key={item.id}
              className={
                item.id === "babak-final"
                  ? "col-span-2 space-y-2 md:col-span-1"
                  : "space-y-2"
              }
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <img
                  src={item.icon}
                  alt=""
                  width={30}
                  height={30}
                  loading="lazy"
                  aria-hidden="true"
                  className="h-[20px] w-[20px] shrink-0 sm:h-[22px] sm:w-[22px]"
                />
                <h3 className="text-[15px] font-normal leading-normal text-white sm:text-[16px] lg:text-[18px]">
                  {item.label}
                </h3>
              </div>

              <p className="text-[14.5px] font-bold leading-[22px] text-white sm:text-[16px] sm:leading-[25px] lg:text-[19px] lg:leading-[28px]">
                {item.line1}
                <br />
                {item.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
