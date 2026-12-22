import React, { useState } from 'react';
import { Calendar, MoonStar } from 'lucide-react';
import {
  HIJRI_MONTHS_1448,
  HIJRI_YEAR_RAMADAN_2027,
  getTodayHijriFormatted,
} from '../utils/ramadanCalendar';

export const HijriYearCalendar: React.FC = () => {
  const [activeMonth, setActiveMonth] = useState<number>(9); // Ramadan = 9e mois
  const [pulsingMonth, setPulsingMonth] = useState<number | null>(null);
  const todayHijri = getTodayHijriFormatted();

  const handleSelectMonth = (num: number) => {
    setActiveMonth(num);
    setPulsingMonth(num);
    window.setTimeout(() => {
      setPulsingMonth((prev) => (prev === num ? null : prev));
    }, 520);
  };

  return (
    <section aria-label="Calendrier Hégire Musulman 1448 H">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#8c8279] uppercase">
            <span className="h-[1px] w-5 bg-[#e5855c]" />
            <MoonStar className="h-3.5 w-3.5 text-[#e5855c]" />
            <span>Année Hégire {HIJRI_YEAR_RAMADAN_2027} H · 12 Mois</span>
          </div>
          <h2 className="font-editorial text-3xl text-[#f7f4f0] sm:text-4xl">
            Calendrier Hégire{' '}
            <span className="italic text-[#e5855c]">
              {HIJRI_YEAR_RAMADAN_2027} H
            </span>
          </h2>
          <p className="mt-1 text-xs text-[#8c8279] sm:text-sm">
            Correspondance lunaire complète de l’an 1448 de l’Hégire (juin 2026
            – juin 2027).
          </p>
        </div>

        {/* Today in Hijri badge */}
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/10 bg-[#151210] px-4 py-2 text-xs text-[#d7cfc7] sm:self-auto">
          <Calendar className="h-3.5 w-3.5 text-[#e5855c]" />
          <span>Aujourd’hui :</span>
          <strong className="font-semibold text-[#f7f4f0]">
            {todayHijri.full}
          </strong>
        </div>
      </div>

      {/* 12 Hijri Months Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {HIJRI_MONTHS_1448.map((m) => {
          const isSelected = activeMonth === m.number;
          return (
            <button
              key={m.number}
              type="button"
              onClick={() => handleSelectMonth(m.number)}
              className={`card-terracotta flex h-full flex-col justify-between rounded-2xl p-4 text-left ${
                isSelected ? 'is-halo-active' : ''
              } ${pulsingMonth === m.number ? 'halo-pulse-once' : ''}`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-semibold tabular-nums ${
                      m.isRamadan || isSelected
                        ? 'terracotta-tile text-[#151210]'
                        : 'bg-[#1b1815] text-[#9c948c] ring-1 ring-white/8'
                    }`}
                  >
                    {String(m.number).padStart(2, '0')}
                  </span>

                  <span className="text-base font-medium text-[#e5855c]/90">
                    {m.nameAr}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-2xl text-[#f7f4f0]">
                    {m.nameFr}
                  </h3>
                  <span className="text-[11px] text-[#7a7169]">
                    {m.days} jours
                  </span>
                </div>

                <p className="mt-1 text-xs text-[#9c948c]">
                  {m.approxStartGregorian} — {m.approxEndGregorian}
                </p>
              </div>

              {m.highlight ? (
                <div className="mt-3 border-t border-white/6 pt-2.5">
                  <p className="text-[11px] leading-relaxed text-[#f0a37e]">
                    {m.highlight}
                  </p>
                </div>
              ) : (
                <div className="mt-3 border-t border-white/5 pt-2.5">
                  <p className="text-[11px] text-[#665f58]">
                    Année hégirienne 1448 H
                  </p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
