import React, { useMemo, useState } from 'react';
import { CalendarDays, Moon, Sparkles, Sunset } from 'lucide-react';
import { RamadanDaySchedule } from '../utils/ramadanCalendar';
import { CityInfo } from '../data/cities';

interface RamadanMonthGridProps {
  schedule: RamadanDaySchedule[];
  selectedDayNumber: number;
  onSelectDay: (dayNumber: number) => void;
  city: CityInfo;
}

type DecadeFilter = 'all' | 'first10' | 'mid10' | 'last10';

export const RamadanMonthGrid: React.FC<RamadanMonthGridProps> = ({
  schedule,
  selectedDayNumber,
  onSelectDay,
  city,
}) => {
  const [decadeFilter, setDecadeFilter] = useState<DecadeFilter>('all');
  const [pulsingKey, setPulsingKey] = useState<string | null>(null);

  const pulse = (key: string) => {
    setPulsingKey(key);
    window.setTimeout(() => {
      setPulsingKey((prev) => (prev === key ? null : prev));
    }, 520);
  };

  const filteredDays = useMemo(() => {
    if (decadeFilter === 'first10') {
      return schedule.filter((d) => d.ramadanDay <= 10);
    }
    if (decadeFilter === 'mid10') {
      return schedule.filter((d) => d.ramadanDay >= 11 && d.ramadanDay <= 20);
    }
    if (decadeFilter === 'last10') {
      return schedule.filter((d) => d.ramadanDay >= 21);
    }
    return schedule;
  }, [schedule, decadeFilter]);

  return (
    <section aria-label="Calendrier complet des 30 jours du Ramadan 2027">
      {/* Header + Filter Pills */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#8c8279] uppercase">
            <span className="h-[1px] w-5 bg-[#e5855c]" />
            <CalendarDays className="h-3.5 w-3.5 text-[#e5855c]" />
            <span>Calendrier du mois · 1448 H</span>
          </div>
          <h2 className="font-editorial text-3xl text-[#f7f4f0] sm:text-4xl">
            Les 30 jours de{' '}
            <span className="italic text-[#e5855c]">Ramadan 2027</span>
          </h2>
          <p className="mt-1 text-xs text-[#8c8279] sm:text-sm">
            Horaires complets pour {city.name} ({city.countryLabel}) · Cliquez
            sur un jour pour l’afficher en détail.
          </p>
        </div>

        {/* Decade Filter Floating Pills */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: '30 jours' },
              { id: 'first10', label: '1 – 10' },
              { id: 'mid10', label: '11 – 20' },
              { id: 'last10', label: '21 – 30 · Qadr' },
            ] as const
          ).map((tab) => {
            const active = decadeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDecadeFilter(tab.id);
                  pulse(`tab-${tab.id}`);
                }}
                className={`btn-floating rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  active
                    ? 'is-halo-active border-[#e5855c]/65 bg-[#231914] text-[#f7f4f0]'
                    : 'border-white/10 bg-[#141210] text-[#9c948c] hover:text-[#f5f2ed]'
                } ${pulsingKey === `tab-${tab.id}` ? 'halo-pulse-once' : ''}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MOBILE VIEW: Touch-friendly cards (< md) */}
      <div className="grid gap-3 md:hidden">
        {filteredDays.map((day) => {
          const isSelected = day.ramadanDay === selectedDayNumber;
          return (
            <button
              key={day.ramadanDay}
              type="button"
              onClick={() => {
                onSelectDay(day.ramadanDay);
                pulse(`m-day-${day.ramadanDay}`);
              }}
              className={`card-terracotta w-full rounded-2xl p-4 text-left ${
                isSelected ? 'is-halo-active' : ''
              } ${pulsingKey === `m-day-${day.ramadanDay}` ? 'halo-pulse-once' : ''}`}
            >
              {/* Card Top Row */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${
                      isSelected
                        ? 'terracotta-tile text-[#151210]'
                        : 'bg-[#1c1815] text-[#e5855c] ring-1 ring-white/10'
                    }`}
                  >
                    {String(day.ramadanDay).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#f7f4f0]">
                      {day.hijriDateLabel}
                    </p>
                    <p className="text-[11px] text-[#8c8279]">
                      {day.weekdayShort} {day.gregorianShort} 2027 ·{' '}
                      {day.fastingDuration}
                    </p>
                  </div>
                </div>

                {day.is27thNight ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#e5855c]/45 bg-[#261a14] px-2.5 py-0.5 text-[10px] font-medium text-[#f2a984]">
                    <Sparkles className="h-2.5 w-2.5" />
                    27e nuit
                  </span>
                ) : day.isLaylatAlQadrWindow ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#e5855c]/25 bg-[#1b1512] px-2 py-0.5 text-[10px] text-[#e5855c]">
                    <Sparkles className="h-2.5 w-2.5" />
                    Impaire
                  </span>
                ) : null}
              </div>

              {/* Fasting Start & End */}
              <div className="mb-3 grid grid-cols-2 gap-2">
                <div className="flex items-center justify-between rounded-xl border border-white/6 bg-[#100e0d] px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#9c948c]">
                    <Moon className="h-3 w-3 text-[#e5855c]" />
                    Début
                  </span>
                  <span className="text-sm font-semibold text-[#f5f2ed] tabular-nums">
                    {day.imsak}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#e5855c]/25 bg-[#191310] px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#e5855c]">
                    <Sunset className="h-3 w-3" />
                    Iftar
                  </span>
                  <span className="text-sm font-semibold text-[#f2a984] tabular-nums">
                    {day.maghrib}
                  </span>
                </div>
              </div>

              {/* 5 Prayers Compact Row */}
              <div className="grid grid-cols-5 gap-1 border-t border-white/6 pt-2.5 text-center">
                {[
                  { label: 'Fajr', time: day.fajr },
                  { label: 'Dhuhr', time: day.dhuhr },
                  { label: 'Asr', time: day.asr },
                  { label: 'Maghr.', time: day.maghrib },
                  { label: 'Isha', time: day.isha },
                ].map((p) => (
                  <div key={p.label}>
                    <p className="text-[10px] text-[#7a7169]">{p.label}</p>
                    <p className="text-xs font-medium text-[#dfd8cf] tabular-nums">
                      {p.time}
                    </p>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* DESKTOP VIEW: Structured Editorial Schedule Table (>= md) */}
      <div className="hidden overflow-hidden rounded-3xl border border-white/8 bg-[#12100e] md:block">
        {/* Table Header */}
        <div className="grid grid-cols-[64px_1.5fr_0.9fr_0.9fr_0.9fr_0.9fr_0.9fr_0.95fr_0.9fr_84px] items-center gap-2 border-b border-white/8 bg-[#161311] px-5 py-3.5 text-[10px] font-semibold tracking-[0.16em] text-[#8c8279] uppercase">
          <span>Jour</span>
          <span>Date Hégire &amp; Grégorienne</span>
          <span className="text-[#f0a37e]">Début (Imsak)</span>
          <span>Fajr</span>
          <span>Dhuhr</span>
          <span>Asr</span>
          <span className="text-[#e5855c]">Fin (Iftar)</span>
          <span>Isha</span>
          <span className="text-right">Durée</span>
          <span className="text-right">Note</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/5 p-2">
          {filteredDays.map((day) => {
            const isSelected = day.ramadanDay === selectedDayNumber;
            return (
              <button
                key={day.ramadanDay}
                type="button"
                onClick={() => {
                  onSelectDay(day.ramadanDay);
                  pulse(`d-day-${day.ramadanDay}`);
                }}
                className={`card-terracotta mb-1 grid w-full grid-cols-[64px_1.5fr_0.9fr_0.9fr_0.9fr_0.9fr_0.9fr_0.95fr_0.9fr_84px] items-center gap-2 rounded-xl border-transparent bg-transparent px-3 py-2.5 text-left text-sm transition ${
                  isSelected
                    ? 'is-halo-active bg-[#1c1613]'
                    : 'hover:bg-[#171411]'
                } ${pulsingKey === `d-day-${day.ramadanDay}` ? 'halo-pulse-once' : ''}`}
              >
                <div>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${
                      isSelected
                        ? 'terracotta-tile text-[#151210]'
                        : 'bg-[#1b1815] text-[#c7beb5]'
                    }`}
                  >
                    {String(day.ramadanDay).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <p className="font-medium text-[#f5f2ed]">
                    {day.ramadanDay} Ramadan{' '}
                    <span className="text-[#8c8279]">1448</span>
                  </p>
                  <p className="text-xs text-[#8c8279]">
                    {day.weekdayShort} {day.gregorianShort} 2027
                  </p>
                </div>

                <span className="font-semibold text-[#f2a984] tabular-nums">
                  {day.imsak}
                </span>
                <span className="text-[#d7cfc7] tabular-nums">{day.fajr}</span>
                <span className="text-[#b8afa6] tabular-nums">{day.dhuhr}</span>
                <span className="text-[#b8afa6] tabular-nums">{day.asr}</span>
                <span className="font-semibold text-[#e5855c] tabular-nums">
                  {day.maghrib}
                </span>
                <span className="text-[#d7cfc7] tabular-nums">{day.isha}</span>
                <span className="text-right text-xs text-[#9c948c] tabular-nums">
                  {day.fastingDuration}
                </span>

                <div className="flex justify-end">
                  {day.is27thNight ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#e5855c]/45 bg-[#261a14] px-2 py-0.5 text-[10px] font-medium text-[#f2a984]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Qadr
                    </span>
                  ) : day.isLaylatAlQadrWindow ? (
                    <span className="rounded-full border border-[#e5855c]/25 px-2 py-0.5 text-[10px] text-[#e5855c]">
                      Impaire
                    </span>
                  ) : day.isWeekend ? (
                    <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-[#7a7169]">
                      Week-end
                    </span>
                  ) : (
                    <span className="text-xs text-[#4b453f]">—</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
