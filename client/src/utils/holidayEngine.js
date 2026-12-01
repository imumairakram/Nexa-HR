export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const CUSTOM_HOLIDAYS_KEY = 'nexahr_custom_holidays';
const NATIONAL_CACHE_PREFIX = 'nexahr_national_holidays_';

function getConfiguredCountry() {
  try {
    const raw = localStorage.getItem('nexahr_company_settings');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.country) return parsed.country.toUpperCase();
    }
  } catch {}
  return 'PK';
}

/**
 * Fetches official national public holidays for a given year and ISO country code
 * from the Nager.Date Public Holidays API and caches them in localStorage.
 */
export async function fetchNationalHolidays(year, countryCode) {
  const code = (countryCode || getConfiguredCountry()).toUpperCase();
  const cacheKey = `${NATIONAL_CACHE_PREFIX}${code}_${year}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch {}

  try {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${code}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) return [];

    const mapped = data.map((item, idx) => ({
      id: `nat-${code}-${year}-${idx}`,
      name: item.name || item.localName,
      localName: item.localName,
      date: item.date,
      type: 'Gazetted National',
      category: 'NATIONAL',
      description: item.localName && item.localName !== item.name
        ? `${item.localName} (${code} National Holiday)`
        : `Official National Holiday (${code})`,
      isNational: true,
      countryCode: code,
    }));

    try {
      localStorage.setItem(cacheKey, JSON.stringify(mapped));
      window.dispatchEvent(new CustomEvent('nexahr_holidays_updated'));
    } catch {}

    return mapped;
  } catch (err) {
    console.warn(`Failed to fetch national holidays for ${code} (${year}):`, err.message);
    return [];
  }
}

function getCachedNationalHolidays(year, countryCode) {
  const code = (countryCode || getConfiguredCountry()).toUpperCase();
  try {
    const raw = localStorage.getItem(`${NATIONAL_CACHE_PREFIX}${code}_${year}`);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function getCustomHolidays() {
  try {
    const raw = localStorage.getItem(CUSTOM_HOLIDAYS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addCustomHoliday(holiday) {
  const list = getCustomHolidays();
  const newItem = {
    ...holiday,
    id: holiday.id || `custom-${Date.now()}`,
    isCustom: true,
  };
  const updated = [...list, newItem];
  try {
    localStorage.setItem(CUSTOM_HOLIDAYS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('nexahr_holidays_updated'));
  } catch {}
  return newItem;
}

export function deleteCustomHoliday(id) {
  const list = getCustomHolidays();
  const updated = list.filter((h) => h.id !== id);
  try {
    localStorage.setItem(CUSTOM_HOLIDAYS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('nexahr_holidays_updated'));
  } catch {}
  return updated;
}

export function getAvailableYears() {
  const current = new Date().getFullYear();
  return [current - 1, current, current + 1, current + 2];
}

export function getLiveHijriDate(dateInput = new Date()) {
  try {
    const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
    return new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(d);
  } catch {
    return '';
  }
}

function formatDisplayDate(dateStr, dateFormat = 'DD/MM/YYYY') {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const dd = String(d).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const monthShort = MONTH_NAMES[m - 1]?.slice(0, 3) || mm;

  if (dateFormat === 'YYYY-MM-DD') return `${y}-${mm}-${dd}`;
  if (dateFormat === 'MM/DD/YYYY') return `${mm}/${dd}/${y}`;
  if (dateFormat === 'DD MMM, YYYY') return `${dd} ${monthShort}, ${y}`;
  return `${dd}/${mm}/${y}`;
}

export function getYearHolidays(year, timezone = 'Asia/Karachi', dateFormat = 'DD/MM/YYYY', countryCode) {
  const code = (countryCode || getConfiguredCountry()).toUpperCase();
  const national = getCachedNationalHolidays(year, code);
  const custom = getCustomHolidays().filter((h) => {
    const hYear = parseInt((h.date || '').split('-')[0], 10);
    return hYear === Number(year);
  });

  const combined = [...national, ...custom];
  const todayStr = new Date().toISOString().split('T')[0];

  return combined
    .map((h) => {
      const dateObj = new Date(`${h.date}T00:00:00`);
      const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
      const monthIndex = dateObj.getMonth();
      const status =
        h.date === todayStr ? 'ACTIVE_TODAY' : h.date > todayStr ? 'UPCOMING' : 'PASSED';

      return {
        ...h,
        title: h.name || h.title,
        name: h.name || h.title,
        formattedDate: formatDisplayDate(h.date, dateFormat),
        dayOfWeek,
        monthIndex,
        monthName: MONTH_NAMES[monthIndex] || '',
        status,
        category: h.category || (h.type?.includes('Religious') ? 'RELIGIOUS' : h.type?.includes('Optional') ? 'OPTIONAL' : 'NATIONAL'),
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
