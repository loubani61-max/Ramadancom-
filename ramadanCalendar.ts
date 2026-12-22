import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
  PrayerTimes,
} from 'adhan';
import { CityInfo } from '../data/cities';

export type CalcMethodId = 'uoif12' | 'emb15' | 'mwl18';

export interface CalcMethodOption {
  id: CalcMethodId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CALC_METHODS: CalcMethodOption[] = [
  {
    id: 'uoif12',
    label: 'UOIF / Grande Mosquée de Paris (12°)',
    shortLabel: 'France · 12°',
    description: 'Standard majoritaire en France (Fajr 12° / Isha 12°)',
  },
  {
    id: 'emb15',
    label: 'Belgique / Angle Européen (15°)',
    shortLabel: 'Belgique · 15°',
    description: 'Référence courante en Belgique (Fajr 15° / Isha 15°)',
  },
  {
    id: 'mwl18',
    label: 'Ligue Islamique Mondiale (MWL 18°/17°)',
    shortLabel: 'MWL · 18°',
    description: 'Calcul astronomique classique (Fajr 18° / Isha 17°)',
  },
];

export interface RamadanDaySchedule {
  ramadanDay: number;
  hijriDateLabel: string;
  hijriShortLabel: string;
  hijriYear: number;
  gregorianDate: Date;
  gregorianLabel: string;
  gregorianShort: string;
  weekdayShort: string;
  isWeekend: boolean;
  isLaylatAlQadrWindow: boolean;
  is27thNight: boolean;
  imsak: string; // Début du jeûne (Fajr - 10 min)
  fajr: string;
  sunrise: string; // Chourouk
  dhuhr: string;
  asr: string;
  maghrib: string; // Fin du jeûne / Iftar
  isha: string;
  fastingDuration: string;
  imsakDate: Date;
  fajrDate: Date;
  maghribDate: Date;
}

export interface HijriMonth1448 {
  number: number;
  nameFr: string;
  nameAr: string;
  approxStartGregorian: string;
  approxEndGregorian: string;
  days: number;
  highlight?: string;
  isRamadan?: boolean;
}

export const HIJRI_YEAR_RAMADAN_2027 = 1448;

export const HIJRI_MONTHS_1448: HijriMonth1448[] = [
  {
    number: 1,
    nameFr: 'Mouharram',
    nameAr: 'محرم',
    approxStartGregorian: '16 juin 2026',
    approxEndGregorian: '15 juillet 2026',
    days: 30,
    highlight: 'Nouvel An Hégire 1448 · Achoura (10 Mouharram)',
  },
  {
    number: 2,
    nameFr: 'Safar',
    nameAr: 'صفر',
    approxStartGregorian: '16 juillet 2026',
    approxEndGregorian: '13 août 2026',
    days: 29,
  },
  {
    number: 3,
    nameFr: 'Rabia al-Awwal',
    nameAr: 'ربيع الأول',
    approxStartGregorian: '14 août 2026',
    approxEndGregorian: '12 septembre 2026',
    days: 30,
    highlight: 'Mawlid an-Nabi (12 Rabia al-Awwal · ~25 août 2026)',
  },
  {
    number: 4,
    nameFr: 'Rabia ath-Thani',
    nameAr: 'ربيع الثاني',
    approxStartGregorian: '13 septembre 2026',
    approxEndGregorian: '11 octobre 2026',
    days: 29,
  },
  {
    number: 5,
    nameFr: 'Joumada al-Oula',
    nameAr: 'جمادى الأولى',
    approxStartGregorian: '12 octobre 2026',
    approxEndGregorian: '10 novembre 2026',
    days: 30,
  },
  {
    number: 6,
    nameFr: 'Joumada ath-Thania',
    nameAr: 'جمادى الثانية',
    approxStartGregorian: '11 novembre 2026',
    approxEndGregorian: '9 décembre 2026',
    days: 29,
  },
  {
    number: 7,
    nameFr: 'Rajab',
    nameAr: 'رجب',
    approxStartGregorian: '10 décembre 2026',
    approxEndGregorian: '8 janvier 2027',
    days: 30,
    highlight: 'Al-Isra wal-Mi’raj (27 Rajab)',
  },
  {
    number: 8,
    nameFr: 'Chaabane',
    nameAr: 'شعبان',
    approxStartGregorian: '9 janvier 2027',
    approxEndGregorian: '7 février 2027',
    days: 30,
    highlight: 'Nuit de la Mi-Chaabane (15 Chaabane)',
  },
  {
    number: 9,
    nameFr: 'Ramadan',
    nameAr: 'رمضان',
    approxStartGregorian: '8 février 2027',
    approxEndGregorian: '9 mars 2027',
    days: 30,
    highlight: 'Mois sacré du jeûne · Laylat al-Qadr (27 Ramadan)',
    isRamadan: true,
  },
  {
    number: 10,
    nameFr: 'Chawwal',
    nameAr: 'شوال',
    approxStartGregorian: '10 mars 2027',
    approxEndGregorian: '7 avril 2027',
    days: 29,
    highlight: 'Aïd el-Fitr (1er Chawwal 1448 · ~10 mars 2027)',
  },
  {
    number: 11,
    nameFr: 'Dhou al-Qi’da',
    nameAr: 'ذو القعدة',
    approxStartGregorian: '8 avril 2027',
    approxEndGregorian: '7 mai 2027',
    days: 30,
  },
  {
    number: 12,
    nameFr: 'Dhou al-Hijja',
    nameAr: 'ذو الحجة',
    approxStartGregorian: '8 mai 2027',
    approxEndGregorian: '5 juin 2027',
    days: 29,
    highlight: 'Jour d’Arafat (9) · Aïd el-Adha (10 Dhou al-Hijja · ~17 mai 2027)',
  },
];

function getCalculationParameters(methodId: CalcMethodId): CalculationParameters {
  let params: CalculationParameters;
  if (methodId === 'uoif12') {
    params = CalculationMethod.Other();
    params.fajrAngle = 12;
    params.ishaAngle = 12;
  } else if (methodId === 'emb15') {
    params = CalculationMethod.Other();
    params.fajrAngle = 15;
    params.ishaAngle = 15;
  } else {
    params = CalculationMethod.MuslimWorldLeague();
  }
  params.madhab = Madhab.Shafi;
  params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;
  return params;
}

export function formatTimeInZone(date: Date, timezone: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

function formatDuration(start: Date, end: Date): string {
  const diffMs = Math.max(0, end.getTime() - start.getTime());
  const totalMinutes = Math.round(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
}

export function buildRamadan2027Schedule(
  city: CityInfo,
  methodId: CalcMethodId,
  startDayOffset: 0 | 1 = 0 // 0 = 8 fév 2027, 1 = 9 fév 2027
): RamadanDaySchedule[] {
  const coords = new Coordinates(city.lat, city.lng);
  const params = getCalculationParameters(methodId);
  const schedule: RamadanDaySchedule[] = [];

  for (let i = 0; i < 30; i++) {
    const ramadanDay = i + 1;
    // Use midday UTC so date arithmetic never hits DST edge
    const date = new Date(Date.UTC(2027, 1, 8 + startDayOffset + i, 12, 0, 0));
    const prayerTimes = new PrayerTimes(coords, date, params);

    // Imsak = 10 minutes before Fajr (precautionary fasting start)
    const imsakDate = new Date(prayerTimes.fajr.getTime() - 10 * 60 * 1000);

    const gregorianLabel = new Intl.DateTimeFormat('fr-FR', {
      timeZone: city.timezone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);

    const gregorianShort = new Intl.DateTimeFormat('fr-FR', {
      timeZone: city.timezone,
      day: '2-digit',
      month: 'short',
    }).format(date);

    const weekdayShort = new Intl.DateTimeFormat('fr-FR', {
      timeZone: city.timezone,
      weekday: 'short',
    })
      .format(date)
      .replace('.', '');

    const dayOfWeek = date.getUTCDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    schedule.push({
      ramadanDay,
      hijriDateLabel: `${ramadanDay} Ramadan ${HIJRI_YEAR_RAMADAN_2027} H`,
      hijriShortLabel: `${ramadanDay} Ram. 1448`,
      hijriYear: HIJRI_YEAR_RAMADAN_2027,
      gregorianDate: date,
      gregorianLabel:
        gregorianLabel.charAt(0).toUpperCase() + gregorianLabel.slice(1),
      gregorianShort,
      weekdayShort:
        weekdayShort.charAt(0).toUpperCase() + weekdayShort.slice(1),
      isWeekend,
      isLaylatAlQadrWindow: ramadanDay >= 21 && ramadanDay % 2 === 1,
      is27thNight: ramadanDay === 27,
      imsak: formatTimeInZone(imsakDate, city.timezone),
      fajr: formatTimeInZone(prayerTimes.fajr, city.timezone),
      sunrise: formatTimeInZone(prayerTimes.sunrise, city.timezone),
      dhuhr: formatTimeInZone(prayerTimes.dhuhr, city.timezone),
      asr: formatTimeInZone(prayerTimes.asr, city.timezone),
      maghrib: formatTimeInZone(prayerTimes.maghrib, city.timezone),
      isha: formatTimeInZone(prayerTimes.isha, city.timezone),
      fastingDuration: formatDuration(imsakDate, prayerTimes.maghrib),
      imsakDate,
      fajrDate: prayerTimes.fajr,
      maghribDate: prayerTimes.maghrib,
    });
  }

  return schedule;
}

export function getTodayHijriFormatted(): {
  full: string;
  year: string;
} {
  try {
    const now = new Date();
    const full = new Intl.DateTimeFormat('fr-FR-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
    const yearMatch = full.match(/\d{4}/);
    return {
      full,
      year: yearMatch ? `${yearMatch[0]} H` : '1448 H',
    };
  } catch {
    return {
      full: 'Calendrier Hégire 1448',
      year: '1448 H',
    };
  }
}

export function getCountdownToRamadan(startDayOffset: 0 | 1 = 0): {
  status: 'before' | 'during' | 'after';
  daysLeft: number;
  hoursLeft: number;
  minutesLeft: number;
  currentRamadanDay?: number;
} {
  const now = new Date();
  // Start of 1 Ramadan 1448 in CET (UTC+1)
  const start = new Date(Date.UTC(2027, 1, 8 + startDayOffset, 0, 0, 0));
  const end = new Date(Date.UTC(2027, 1, 8 + startDayOffset + 30, 0, 0, 0));

  if (now < start) {
    const diff = start.getTime() - now.getTime();
    const daysLeft = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutesLeft = Math.floor((diff / (1000 * 60)) % 60);
    return { status: 'before', daysLeft, hoursLeft, minutesLeft };
  }

  if (now >= start && now < end) {
    const diff = now.getTime() - start.getTime();
    const currentRamadanDay = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return {
      status: 'during',
      daysLeft: 0,
      hoursLeft: 0,
      minutesLeft: 0,
      currentRamadanDay,
    };
  }

  return { status: 'after', daysLeft: 0, hoursLeft: 0, minutesLeft: 0 };
}
