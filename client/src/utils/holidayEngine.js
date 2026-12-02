import Holidays from 'date-holidays';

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

export async function fetchNationalHolidays(year, countryCode) {
  return getNationalHolidaysForCountry(year, countryCode);
}

function getNationalHolidaysForCountry(year, countryCode) {
  const code = (countryCode || getConfiguredCountry()).toUpperCase();
  try {
    const hd = new Holidays(code, { languages: 'en' });
    const list = hd.getHolidays(Number(year)) || [];
    return list.map((item, idx) => {
      const dateStr = (item.date || '').split(' ')[0];
      const rawType = (item.type || 'public').toLowerCase();
      let type = 'Gazetted National';
      let category = 'NATIONAL';

      if (rawType === 'bank') {
        type = 'Bank Holiday';
        category = 'OPTIONAL';
      } else if (rawType === 'optional' || rawType === 'observance') {
        type = 'Optional Holiday';
        category = 'OPTIONAL';
      }

      return {
        id: `nat-${code}-${year}-${idx}`,
        name: item.name,
        date: dateStr,
        type,
        category,
        description: `Official ${type} (${code})`,
        isNational: true,
        countryCode: code,
      };
    });
  } catch (err) {
    console.warn(`Failed to load holidays for ${code} (${year}):`, err.message);
    return [];
  }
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
  const [y, m, d] = (dateStr || '').split('-').map(Number);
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
  const national = getNationalHolidaysForCountry(year, code);
  const custom = getCustomHolidays().filter((h) => {
    const hYear = parseInt((h.date || '').split('-')[0], 10);
    return hYear === Number(year);
  });

  const combined = [...national, ...custom];
  const todayStr = new Date().toISOString().split('T')[0];

  return combined
    .filter((h) => Boolean(h.date))
    .map((h) => {
      const dateObj = new Date(`${h.date}T00:00:00`);
      const todayObj = new Date(`${todayStr}T00:00:00`);
      const diffDays = Math.round((dateObj - todayObj) / (1000 * 60 * 60 * 24));
      const countdown =
        diffDays === 0
          ? 'Today'
          : diffDays === 1
            ? 'Tomorrow'
            : diffDays > 1
              ? `In ${diffDays} days`
              : 'Observed';

      const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
      const monthIndex = dateObj.getMonth();
      const monthName = MONTH_NAMES[monthIndex] || '';
      const monthShort = monthName.slice(0, 3);
      const dayNum = String(dateObj.getDate()).padStart(2, '0');
      const status =
        h.date === todayStr ? 'ACTIVE_TODAY' : h.date > todayStr ? 'UPCOMING' : 'PASSED';

      return {
        ...h,
        title: h.name || h.title,
        name: h.name || h.title,
        formattedDate: formatDisplayDate(h.date, dateFormat),
        day: dayOfWeek,
        dayOfWeek,
        dayNum,
        monthIndex,
        monthName,
        monthShort,
        status,
        countdown,
        category: h.category || (h.type?.includes('Religious') ? 'RELIGIOUS' : h.type?.includes('Optional') ? 'OPTIONAL' : 'NATIONAL'),
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
