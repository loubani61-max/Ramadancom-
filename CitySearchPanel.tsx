import React, { useMemo, useState } from 'react';
import { MapPin, Search, SlidersHorizontal, X, Check } from 'lucide-react';
import {
  CITIES,
  CityInfo,
  CountryCode,
  normalizeSearchText,
import { CITIES } from "./cities"
import {
  CALC_METHODS,
  CalcMethodId,
} from '../utils/ramadanCalendar';

interface CitySearchPanelProps {
  selectedCity: CityInfo;
  onSelectCity: (city: CityInfo) => void;
  calcMethod: CalcMethodId;
  onChangeCalcMethod: (method: CalcMethodId) => void;
  startDayOffset: 0 | 1;
  onChangeStartDayOffset: (offset: 0 | 1) => void;
}

type CountryFilter = 'ALL' | CountryCode;

export const CitySearchPanel: React.FC<CitySearchPanelProps> = ({
  selectedCity,
  onSelectCity,
  calcMethod,
  onChangeCalcMethod,
  startDayOffset,
  onChangeStartDayOffset,
}) => {
  const [countryFilter, setCountryFilter] = useState<CountryFilter>(
    selectedCity.country
  );
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [pulsingId, setPulsingId] = useState<string | null>(null);

  const triggerPulse = (id: string) => {
    setPulsingId(id);
    window.setTimeout(() => {
      setPulsingId((prev) => (prev === id ? null : prev));
    }, 520);
  };

  const filteredCities = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    return CITIES.filter((c) => {
      if (countryFilter !== 'ALL' && c.country !== countryFilter) return false;
      if (!normalizedQuery) return true;
      return (
        normalizeSearchText(c.name).includes(normalizedQuery) ||
        normalizeSearchText(c.region).includes(normalizedQuery) ||
        normalizeSearchText(c.countryLabel).includes(normalizedQuery)
      );
    });
  }, [countryFilter, query]);

  const quickCities = useMemo(() => {
    if (query.trim().length > 0) {
      return filteredCities.slice(0, 14);
    }
    const base = CITIES.filter((c) =>
      countryFilter === 'ALL' ? true : c.country === countryFilter
    );
    // Show featured first, then up to 10 major cities
    const sorted = [...base].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
    return sorted.slice(0, countryFilter === 'ALL' ? 12 : 10);
  }, [countryFilter, filteredCities, query]);

  const handleCountryClick = (filter: CountryFilter) => {
    setCountryFilter(filter);
    triggerPulse(`country-${filter}`);
  };

  const handleCityClick = (city: CityInfo) => {
    onSelectCity(city);
    triggerPulse(`city-${city.id}`);
    setIsSearchFocused(false);
  };

  return (
    <section
      aria-label="Rechercher une ville en Belgique ou en France"
      className={`card-terracotta rounded-2xl p-4 sm:p-6 ${
        isSearchFocused ? 'is-halo-active' : ''
      }`}
    >
      {/* Micro-header matching screenshot aesthetic */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#8c8279] uppercase">
          <span className="h-[1px] w-5 bg-[#e5855c]" />
          <Search className="h-3.5 w-3.5 text-[#e5855c]" />
          <span>Rechercher · Belgique &amp; France</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowSettings((prev) => !prev);
            triggerPulse('settings-toggle');
          }}
          className={`btn-floating inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1a1715] px-3.5 py-1.5 text-xs font-medium text-[#d7cfc7] ${
            showSettings ? 'is-halo-active text-[#f5f2ed]' : ''
          } ${pulsingId === 'settings-toggle' ? 'halo-pulse-once' : ''}`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#e5855c]" />
          <span>Calcul &amp; Observation</span>
        </button>
      </div>

      {/* Country Switcher + Search Input */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Segmented Country Choice: Belgique / France / Tous */}
        <div
          role="group"
          aria-label="Choisir un pays"
          className="inline-flex w-full shrink-0 items-center gap-1.5 rounded-xl border border-white/8 bg-[#100e0d] p-1 lg:w-auto"
        >
          {(
            [
              { id: 'BE', label: 'Belgique', flag: '🇧🇪' },
              { id: 'FR', label: 'France', flag: '🇫🇷' },
              { id: 'ALL', label: 'Les deux', flag: '✦' },
            ] as const
          ).map((item) => {
            const active = countryFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCountryClick(item.id)}
                className={`btn-floating flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium sm:text-sm lg:flex-initial ${
                  active
                    ? 'is-halo-active border-[#e5855c]/60 bg-[#221a16] text-[#f7f4f0]'
                    : 'border-transparent bg-transparent text-[#9c948c] hover:text-[#f5f2ed]'
                } ${pulsingId === `country-${item.id}` ? 'halo-pulse-once' : ''}`}
              >
                <span className="text-sm leading-none">{item.flag}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#e5855c]" />
          <input
            type="text"
            value={query}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              countryFilter === 'BE'
                ? 'Rechercher en Belgique (Bruxelles, Liège, Anvers, Gand...)'
                : countryFilter === 'FR'
                  ? 'Rechercher en France (Paris, Marseille, Lyon, Lille...)'
                  : 'Rechercher une ville en Belgique ou France...'
            }
            className="w-full rounded-xl border border-white/10 bg-[#100e0d] py-2.5 pr-10 pl-10 text-sm text-[#f5f2ed] placeholder-[#736b63] transition focus:border-[#e5855c]/65 focus:shadow-[0_0_22px_rgba(229,133,92,0.22)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#8c8279] transition hover:bg-white/10 hover:text-[#f5f2ed]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Calculation Settings */}
      {showSettings && (
        <div className="mt-4 grid gap-4 rounded-xl border border-[#e5855c]/20 bg-[#110f0d] p-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-[11px] font-medium tracking-[0.16em] text-[#9c948c] uppercase">
              Méthode de calcul des prières
            </p>
            <div className="flex flex-wrap gap-2">
              {CALC_METHODS.map((m) => {
                const active = calcMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onChangeCalcMethod(m.id);
                      triggerPulse(`method-${m.id}`);
                    }}
                    title={m.description}
                    className={`btn-floating rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      active
                        ? 'is-halo-active border-[#e5855c]/60 bg-[#231914] text-[#f7f4f0]'
                        : 'border-white/10 bg-[#171412] text-[#9c948c] hover:text-[#f5f2ed]'
                    } ${pulsingId === `method-${m.id}` ? 'halo-pulse-once' : ''}`}
                  >
                    {m.shortLabel}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-[#7d756d]">
              {CALC_METHODS.find((m) => m.id === calcMethod)?.description}
            </p>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-medium tracking-[0.16em] text-[#9c948c] uppercase">
              Début du mois (1er Ramadan 1448 H)
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { offset: 0 as const, label: 'Lun. 8 fév. 2027 (Astronomique)' },
                { offset: 1 as const, label: 'Mar. 9 fév. 2027 (+1 jour)' },
              ].map((opt) => {
                const active = startDayOffset === opt.offset;
                return (
                  <button
                    key={opt.offset}
                    type="button"
                    onClick={() => {
                      onChangeStartDayOffset(opt.offset);
                      triggerPulse(`offset-${opt.offset}`);
                    }}
                    className={`btn-floating rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      active
                        ? 'is-halo-active border-[#e5855c]/60 bg-[#231914] text-[#f7f4f0]'
                        : 'border-white/10 bg-[#171412] text-[#9c948c] hover:text-[#f5f2ed]'
                    } ${pulsingId === `offset-${opt.offset}` ? 'halo-pulse-once' : ''}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-[#7d756d]">
              Ajustable selon l’annonce officielle de la nuit du doute.
            </p>
          </div>
        </div>
      )}

      {/* Major Cities Pills / Search Results */}
      <div className="mt-4">
        <div className="mb-2.5 flex items-center justify-between text-xs text-[#8c8279]">
          <span>
            {query.trim()
              ? `${filteredCities.length} ville${filteredCities.length > 1 ? 's' : ''} trouvée${filteredCities.length > 1 ? 's' : ''}`
              : countryFilter === 'BE'
                ? 'Principales villes de Belgique'
                : countryFilter === 'FR'
                  ? 'Principales villes de France'
                  : 'Principales villes — Belgique & France'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#d6cfc7]">
            <MapPin className="h-3 w-3 text-[#e5855c]" />
            <span>
              {selectedCity.name} ({selectedCity.country})
            </span>
          </span>
        </div>

        {quickCities.length === 0 ? (
          <div className="rounded-xl border border-white/6 bg-[#100e0d] px-4 py-5 text-center text-xs text-[#8c8279]">
            Aucune ville trouvée pour « {query} ». Essayez une autre ville de
            Belgique ou de France.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {quickCities.map((city) => {
              const isSelected = city.id === selectedCity.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleCityClick(city)}
                  className={`btn-floating group inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium sm:text-[13px] ${
                    isSelected
                      ? 'is-halo-active border-[#e5855c]/65 bg-[#231914] text-[#f7f4f0]'
                      : 'border-white/10 bg-[#141210] text-[#b8afa6] hover:text-[#f5f2ed]'
                  } ${pulsingId === `city-${city.id}` ? 'halo-pulse-once' : ''}`}
                >
                  <span
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      isSelected
                        ? 'bg-[#e5855c] shadow-[0_0_8px_#e5855c]'
                        : 'bg-[#5c554e] group-hover:bg-[#e5855c]/70'
                    }`}
                  />
                  <span>{city.name}</span>
                  <span className="text-[10px] tracking-wider text-[#7a7169] uppercase">
                    {city.country}
                  </span>
                  {isSelected && (
                    <Check className="h-3 w-3 text-[#e5855c]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
