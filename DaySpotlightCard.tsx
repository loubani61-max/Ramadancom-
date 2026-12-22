import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { CityInfo } from '../data/cities';
import { RamadanDaySchedule } from '../utils/ramadanCalendar';

interface DaySpotlightCardProps {
  day: RamadanDaySchedule;
  city: CityInfo;
  onPrevDay: () => void;
  onNextDay: () => void;
  canPrev: boolean;
  canNext: boolean;
}

export const DaySpotlightCard: React.FC<DaySpotlightCardProps> = ({
  day,
  city,
  onPrevDay,
  onNextDay,
  canPrev,
  canNext,
}) => {
  const [selectedPrayer, setSelectedPrayer] = useState<string>('maghrib');
  const [pulsingBtn, setPulsingBtn] = useState<string | null>(null);

  const pulse = (id: string) => {
    setPulsingBtn(id);
    window.setTimeout(() => {
      setPulsingBtn((prev) => (prev === id ? null : prev));
    }, 520);
  };

  const prayers = [
    {
      id: 'fajr',
      name: 'Fajr',
      subtitle: 'Prière de l’aube',
      time: day.fajr,
      icon: Sunrise,
    },
    {
      id: 'dhuhr',
      name: 'Dhuhr',
      subtitle: 'Prière du midi',
      time: day.dhuhr,
      icon: Sun,
    },
    {
      id: 'asr',
      name: 'Asr',
      subtitle: 'Après-midi',
      time: day.asr,
      icon: Sun,
    },
    {
      id: 'maghrib',
      name: 'Maghrib',
      subtitle: 'Coucher · Iftar',
      time: day.maghrib,
      icon: Sunset,
    },
    {
      id: 'isha',
      name: 'Isha',
      subtitle: 'Prière de la nuit',
      time: day.isha,
      icon: Moon,
    },
  ];

  return (
    <section
      aria-label="Horaires détaillés du jour sélectionné"
      className="card-terracotta is-halo-active relative overflow-hidden rounded-3xl p-5 sm:p-7"
    >
      {/* Subtle radial copper ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-64 w-64 rounded-full bg-[#e5855c]/12 blur-3xl"
      />

      {/* Top window bar inspired by screenshot 1 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5855c]/15 text-xs font-semibold text-[#e5855c] ring-1 ring-[#e5855c]/30 tabular-nums">
            {String(day.ramadanDay).padStart(2, '0')}
          </span>
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#8c8279] uppercase">
              Jour {day.ramadanDay} / 30 · {city.name} ({city.countryLabel})
            </p>
            <h2 className="font-editorial text-2xl text-[#f7f4f0] sm:text-3xl">
              {day.hijriDateLabel}{' '}
              <span className="italic text-[#e5855c]">· {day.gregorianShort}</span>
            </h2>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => {
              onPrevDay();
              pulse('prev');
            }}
            aria-label="Jour précédent"
            className={`btn-floating inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#171412] text-[#e8e1d9] disabled:cursor-not-allowed disabled:opacity-35 ${
              pulsingBtn === 'prev' ? 'halo-pulse-once is-halo-active' : ''
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => {
              onNextDay();
              pulse('next');
            }}
            aria-label="Jour suivant"
            className={`btn-floating inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#171412] text-[#e8e1d9] disabled:cursor-not-allowed disabled:opacity-35 ${
              pulsingBtn === 'next' ? 'halo-pulse-once is-halo-active' : ''
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Date & Special Night Banner */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9c948c]">
        <span>{day.gregorianLabel}</span>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#110f0d] px-3 py-1 text-[#d7cfc7]">
            <Clock className="h-3 w-3 text-[#e5855c]" />
            Durée du jeûne :{' '}
            <strong className="font-semibold text-[#f7f4f0] tabular-nums">
              {day.fastingDuration}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#110f0d] px-3 py-1 text-[#b8afa6]">
            Chourouk :{' '}
            <strong className="font-medium text-[#f5f2ed] tabular-nums">
              {day.sunrise}
            </strong>
          </span>
          {day.is27thNight && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5855c]/45 bg-[#261a14] px-3 py-1 font-medium text-[#f2a984]">
              <Sparkles className="h-3 w-3" />
              27e nuit · Laylat al-Qadr
            </span>
          )}
          {!day.is27thNight && day.isLaylatAlQadrWindow && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5855c]/30 bg-[#1e1612] px-3 py-1 text-[#e5855c]">
              <Sparkles className="h-3 w-3" />
              Nuit impaire · Derniers 10 jours
            </span>
          )}
        </div>
      </div>

      {/* Début & Fin du Jeûne Dual Highlight (inspired by Screenshot 2) */}
      <div className="relative mb-6 grid gap-3.5 sm:grid-cols-2 sm:gap-5">
        {/* Début du jeûne */}
        <div
          onClick={() => {
            setSelectedPrayer('imsak');
            pulse('fast-start');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setSelectedPrayer('imsak');
              pulse('fast-start');
            }
          }}
          className={`card-terracotta cursor-pointer rounded-2xl p-4 sm:p-5 ${
            selectedPrayer === 'imsak' ? 'is-halo-active' : ''
          } ${pulsingBtn === 'fast-start' ? 'halo-pulse-once' : ''}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="terracotta-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#151210]">
                <Moon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#9c948c] uppercase">
                  Début du jeûne · Sahour
                </p>
                <p className="font-editorial text-3xl text-[#f7f4f0] tabular-nums sm:text-4xl">
                  {day.imsak}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-[#e5855c]/30 bg-[#e5855c]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#f0a37e]">
              Imsak
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-2.5 text-xs text-[#8c8279]">
            <span>Fajr (Aube réelle)</span>
            <span className="font-semibold text-[#e6dfd7] tabular-nums">
              {day.fajr}
            </span>
          </div>
        </div>

        {/* Fin du jeûne */}
        <div
          onClick={() => {
            setSelectedPrayer('iftar');
            pulse('fast-end');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setSelectedPrayer('iftar');
              pulse('fast-end');
            }
          }}
          className={`card-terracotta cursor-pointer rounded-2xl p-4 sm:p-5 ${
            selectedPrayer === 'iftar' ? 'is-halo-active' : ''
          } ${pulsingBtn === 'fast-end' ? 'halo-pulse-once' : ''}`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="terracotta-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#151210]">
                <Sunset className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#9c948c] uppercase">
                  Fin du jeûne · Iftar
                </p>
                <p className="font-editorial text-3xl text-[#e5855c] tabular-nums sm:text-4xl">
                  {day.maghrib}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-[#e5855c]/35 bg-[#e5855c]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#f2a984]">
              Maghrib
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/6 pt-2.5 text-xs text-[#8c8279]">
            <span>Tarawih · Prière Isha</span>
            <span className="font-semibold text-[#e6dfd7] tabular-nums">
              {day.isha}
            </span>
          </div>
        </div>
      </div>

      {/* Les 5 Prières Quotidiennes */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#8c8279] uppercase">
          <span className="h-[1px] w-4 bg-[#e5855c]" />
          <span>Les 5 prières du jour</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {prayers.map((prayer) => {
            const Icon = prayer.icon;
            const isActive = selectedPrayer === prayer.id;
            return (
              <button
                key={prayer.id}
                type="button"
                onClick={() => {
                  setSelectedPrayer(prayer.id);
                  pulse(`prayer-${prayer.id}`);
                }}
                className={`card-terracotta flex flex-col items-start rounded-2xl p-3.5 text-left ${
                  isActive ? 'is-halo-active' : ''
                } ${pulsingBtn === `prayer-${prayer.id}` ? 'halo-pulse-once' : ''}`}
              >
                <div className="mb-2.5 flex w-full items-center justify-between">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      isActive
                        ? 'terracotta-tile text-[#151210]'
                        : 'bg-[#1c1815] text-[#e5855c] ring-1 ring-white/8'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] tracking-wider text-[#7a7169] uppercase">
                    {prayer.id === 'maghrib' ? 'Iftar' : 'Salat'}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#f5f2ed]">
                  {prayer.name}
                </p>
                <p className="mb-1 text-[11px] text-[#8c8279]">
                  {prayer.subtitle}
                </p>
                <p
                  className={`font-editorial text-2xl tabular-nums ${
                    isActive ? 'text-[#e5855c]' : 'text-[#f7f4f0]'
                  }`}
                >
                  {prayer.time}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
