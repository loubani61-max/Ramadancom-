import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  Compass,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CITIES, CityInfo } from './data/cities';
import {
  buildRamadan2027Schedule,
  CalcMethodId,
  getCountdownToRamadan,
  getTodayHijriFormatted,
  HIJRI_YEAR_RAMADAN_2027,
} from './utils/ramadanCalendar';
import { RisingParticles } from './components/RisingParticles';
import { RamadanLogo } from './components/RamadanLogo';
import { CitySearchPanel } from './components/CitySearchPanel';
import { DaySpotlightCard } from './components/DaySpotlightCard';
import { RamadanMonthGrid } from './components/RamadanMonthGrid';
import { HijriYearCalendar } from './components/HijriYearCalendar';

type ActiveSection = 'ramadan' | 'hijri';

export function App() {
  // Default to Bruxelles (Belgique) and let users switch instantly between BE & FR
  const [selectedCity, setSelectedCity] = useState<CityInfo>(CITIES[0]);
  const [calcMethod, setCalcMethod] = useState<CalcMethodId>('uoif12');
  const [startDayOffset, setStartDayOffset] = useState<0 | 1>(0);
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [activeSection, setActiveSection] = useState<ActiveSection>('ramadan');
  const [pulsingNav, setPulsingNav] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(() =>
    getCountdownToRamadan(0)
  );

  useEffect(() => {
    setCountdown(getCountdownToRamadan(startDayOffset));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownToRamadan(startDayOffset));
    }, 30000);
    return () => window.clearInterval(timer);
  }, [startDayOffset]);

  // If currently during Ramadan 2027, auto-select today's Ramadan day initially
  useEffect(() => {
    if (countdown.status === 'during' && countdown.currentRamadanDay) {
      setSelectedDayNumber(countdown.currentRamadanDay);
    }
  }, [countdown.status, countdown.currentRamadanDay]);

  const schedule = useMemo(
    () => buildRamadan2027Schedule(selectedCity, calcMethod, startDayOffset),
    [selectedCity, calcMethod, startDayOffset]
  );

  const selectedDay = useMemo(
    () =>
      schedule.find((d) => d.ramadanDay === selectedDayNumber) ?? schedule[0],
    [schedule, selectedDayNumber]
  );

  const todayHijri = useMemo(() => getTodayHijriFormatted(), []);

  const triggerNavPulse = (id: string) => {
    setPulsingNav(id);
    window.setTimeout(() => {
      setPulsingNav((prev) => (prev === id ? null : prev));
    }, 520);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0908] text-[#f5f2ed]">
      {/* Slowly rising small grey particles */}
      <RisingParticles />

      {/* Warm subtle ambient top copper glow */}
      <div
        aria-hidden="true"
        className="ambient-terracotta-glow pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px]"
      />

      {/* TOP BAR: Attribution + Header Navigation */}
      <header className="relative z-20 border-b border-white/6 bg-[#0a0908]/80 backdrop-blur-md">
        {/* Very top credit line as requested: "développé par Samir Loubani" */}
        <div className="border-b border-white/5 bg-[#0e0c0b]/90 px-4 py-2 text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#9c948c] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e5855c] shadow-[0_0_8px_#e5855c]" />
            <span>
              développé par{' '}
              <span className="text-[#f5f2ed]">Samir Loubani</span>
            </span>
            <span className="hidden text-[#5b544e] sm:inline">·</span>
            <span className="hidden text-[#8c8279] sm:inline">
              Belgique &amp; France
            </span>
          </p>
        </div>

        {/* Main Header */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3.5">
            <RamadanLogo size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-editorial text-2xl leading-none text-[#f7f4f0] sm:text-3xl">
                  Ramadan{' '}
                  <span className="italic text-[#e5855c]">2027</span>
                </h1>
                <span className="rounded-full border border-[#e5855c]/35 bg-[#1d1511] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#f0a37e] uppercase">
                  {HIJRI_YEAR_RAMADAN_2027} H
                </span>
              </div>
              <p className="mt-1 text-xs text-[#8c8279]">
                Calendrier Hégire &amp; Horaires de prière · {selectedCity.name}
              </p>
            </div>
          </div>

          {/* Floating Section Switcher */}
          <nav
            aria-label="Navigation principale"
            className="flex w-full items-center gap-2 sm:w-auto"
          >
            <button
              type="button"
              onClick={() => {
                setActiveSection('ramadan');
                triggerNavPulse('nav-ramadan');
              }}
              className={`btn-floating flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium sm:flex-initial sm:text-sm ${
                activeSection === 'ramadan'
                  ? 'is-halo-active border-[#e5855c]/65 bg-[#231914] text-[#f7f4f0]'
                  : 'border-white/10 bg-[#141210] text-[#9c948c] hover:text-[#f5f2ed]'
              } ${pulsingNav === 'nav-ramadan' ? 'halo-pulse-once' : ''}`}
            >
              <Moon className="h-3.5 w-3.5 text-[#e5855c]" />
              <span>Mois de Ramadan</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSection('hijri');
                triggerNavPulse('nav-hijri');
              }}
              className={`btn-floating flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium sm:flex-initial sm:text-sm ${
                activeSection === 'hijri'
                  ? 'is-halo-active border-[#e5855c]/65 bg-[#231914] text-[#f7f4f0]'
                  : 'border-white/10 bg-[#141210] text-[#9c948c] hover:text-[#f5f2ed]'
              } ${pulsingNav === 'nav-hijri' ? 'halo-pulse-once' : ''}`}
            >
              <Calendar className="h-3.5 w-3.5 text-[#e5855c]" />
              <span>Calendrier Hégire 1448</span>
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 pt-8 pb-16 sm:space-y-10 sm:px-6 sm:pt-12">
        {/* HERO SECTION (Inspired by Screenshot 3 & 4) */}
        <section className="text-center">
          <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.22em] text-[#8c8279] uppercase">
            <span className="h-[1px] w-6 bg-[#e5855c]" />
            <Sparkles className="h-3.5 w-3.5 text-[#e5855c]" />
            <span>
              Année Hégire {HIJRI_YEAR_RAMADAN_2027} H ·{' '}
              {startDayOffset === 0 ? '8 février' : '9 février'} —{' '}
              {startDayOffset === 0 ? '9 mars' : '10 mars'} 2027
            </span>
          </div>

          <h2 className="font-editorial mx-auto max-w-3xl text-4xl leading-[1.06] text-[#f7f4f0] sm:text-6xl">
            Votre compagnon{' '}
            <span className="italic text-[#e5855c]">spirituel</span> pour
            chaque jour du Ramadan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#9c948c] sm:text-base">
            Consultez l’année hégire <strong className="font-medium text-[#e6dfd7]">1448 H</strong>,
            les heures des <strong className="font-medium text-[#e6dfd7]">5 prières</strong> ainsi que
            le début (<strong className="font-medium text-[#f0a37e]">Imsak</strong>) et la fin du
            jeûne (<strong className="font-medium text-[#e5855c]">Iftar</strong>) pour toutes les
            grandes villes de Belgique et de France.
          </p>

          {/* Feature / Status Pills inspired by Screenshot 4 */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141210] px-4 py-1.5 text-xs text-[#d7cfc7]">
              <Calendar className="h-3.5 w-3.5 text-[#e5855c]" />
              <span>Hégire : {todayHijri.full}</span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#141210] px-4 py-1.5 text-xs text-[#d7cfc7]">
              <Compass className="h-3.5 w-3.5 text-[#e5855c]" />
              <span>
                {selectedCity.name} · {selectedCity.countryLabel}
              </span>
            </div>

            {countdown.status === 'before' && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5855c]/40 bg-[#1e1511] px-4 py-1.5 text-xs font-medium text-[#f2a984] shadow-[0_0_20px_rgba(229,133,92,0.16)]">
                <Clock className="h-3.5 w-3.5 text-[#e5855c]" />
                <span className="tabular-nums">
                  Dans {countdown.daysLeft} j · {countdown.hoursLeft} h{' '}
                  {countdown.minutesLeft} m
                </span>
              </div>
            )}

            {countdown.status === 'during' && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5855c]/50 bg-[#231812] px-4 py-1.5 text-xs font-medium text-[#f2a984]">
                <Sun className="h-3.5 w-3.5 text-[#e5855c]" />
                <span>
                  En cours · Jour {countdown.currentRamadanDay} de Ramadan 1448
                </span>
              </div>
            )}
          </div>
        </section>

        {/* SEARCH PANEL: BELGIUM & FRANCE */}
        <CitySearchPanel
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          calcMethod={calcMethod}
          onChangeCalcMethod={setCalcMethod}
          startDayOffset={startDayOffset}
          onChangeStartDayOffset={setStartDayOffset}
        />

        {activeSection === 'ramadan' ? (
          <>
            {/* DAY SPOTLIGHT CARD */}
            <DaySpotlightCard
              day={selectedDay}
              city={selectedCity}
              onPrevDay={() =>
                setSelectedDayNumber((d) => Math.max(1, d - 1))
              }
              onNextDay={() =>
                setSelectedDayNumber((d) => Math.min(30, d + 1))
              }
              canPrev={selectedDayNumber > 1}
              canNext={selectedDayNumber < 30}
            />

            {/* 30 DAYS OF RAMADAN */}
            <RamadanMonthGrid
              schedule={schedule}
              selectedDayNumber={selectedDayNumber}
              onSelectDay={(dayNum) => {
                setSelectedDayNumber(dayNum);
              }}
              city={selectedCity}
            />

            {/* HIJRI YEAR 1448 OVERVIEW BELOW AS WELL */}
            <div className="pt-4">
              <HijriYearCalendar />
            </div>
          </>
        ) : (
          <>
            {/* DEDICATED HIJRI CALENDAR 1448 VIEW */}
            <HijriYearCalendar />

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  setActiveSection('ramadan');
                  triggerNavPulse('back-ramadan');
                }}
                className={`btn-floating inline-flex items-center gap-2 rounded-full border border-[#e5855c]/50 bg-[#211712] px-5 py-2.5 text-sm font-medium text-[#f7f4f0] ${
                  pulsingNav === 'back-ramadan'
                    ? 'halo-pulse-once is-halo-active'
                    : ''
                }`}
              >
                <Moon className="h-4 w-4 text-[#e5855c]" />
                <span>Voir les 30 jours de Ramadan 2027</span>
              </button>
            </div>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/6 bg-[#0b0a09]/90 px-4 py-8 text-center">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <RamadanLogo size="sm" />
            <span className="font-editorial text-xl text-[#f5f2ed]">
              Ramadan <span className="italic text-[#e5855c]">2027</span> · 1448 H
            </span>
          </div>
          <p className="text-xs text-[#7d756d]">
            Horaires astronomiques calculés pour la Belgique &amp; la France ·
            Développé par{' '}
            <span className="text-[#c7beb5]">Samir Loubani</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
