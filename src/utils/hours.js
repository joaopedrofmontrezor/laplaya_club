/* ==========================================================================
   HORÁRIOS DE FUNCIONAMENTO
   Funções puras (testadas em tests/unit/hours.test.js). Tudo é calculado no
   fuso de São Paulo, qualquer que seja o fuso do aparelho do visitante.
   ========================================================================== */

export const TIME_ZONE = 'America/Sao_Paulo';
const DAY_NAMES = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
// Ordem de exibição: semana começando na segunda
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

const toMinutes = hhmm => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** '07:00' -> '07h', '22:30' -> '22h30', '24:00' -> '00h' */
export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':');
  const hour = h === '24' ? '00' : h;
  return m === '00' ? `${hour}h` : `${hour}h${m}`;
}

/** Dia da semana e minutos desde 00:00 no horário de São Paulo. */
export function zonedNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);
  const get = type => parts.find(p => p.type === type).value;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

/**
 * Situação agora para uma agenda { dia: [[início, fim], ...] }.
 * Retorna { open, closesAt } ou { open: false, nextOpen: { daysAhead, day, time } }.
 */
export function getStatus(schedule, date = new Date()) {
  const { day, minutes } = zonedNow(date);

  for (const [start, end] of schedule[day] || []) {
    if (minutes >= toMinutes(start) && minutes < toMinutes(end)) {
      return { open: true, closesAt: end, closesInMinutes: toMinutes(end) - minutes };
    }
  }

  for (let daysAhead = 0; daysAhead < 7; daysAhead++) {
    const d = (day + daysAhead) % 7;
    const next = (schedule[d] || [])
      .map(([start]) => start)
      .filter(start => daysAhead > 0 || toMinutes(start) > minutes)
      .sort((a, b) => toMinutes(a) - toMinutes(b))[0];
    if (next) return { open: false, nextOpen: { daysAhead, day: d, time: next } };
  }
  return { open: false, nextOpen: null };
}

/** "hoje às 17h", "amanhã às 07h", "sexta às 11h" */
export function describeNextOpen(nextOpen) {
  if (!nextOpen) return '';
  const when =
    nextOpen.daysAhead === 0 ? 'hoje' : nextOpen.daysAhead === 1 ? 'amanhã' : DAY_NAMES[nextOpen.day].toLowerCase();
  return `${when} às ${formatTime(nextOpen.time)}`;
}

/** Texto curto de status: "Aberto agora · até 22h30" / "Fechado · abre amanhã às 07h". */
export function describeStatus(status) {
  if (status.open) {
    const prefix = status.closesInMinutes <= 30 ? 'Fecha em breve' : 'Aberto agora';
    const until = status.closesAt === '24:00' ? 'meia-noite' : formatTime(status.closesAt);
    return `${prefix} · até ${until}`;
  }
  return status.nextOpen ? `Fechado · abre ${describeNextOpen(status.nextOpen)}` : 'Fechado';
}

/**
 * Linhas para exibir na página, agrupando dias seguidos com o mesmo horário:
 * ["Segunda a Sexta: 07h às 22h30", "Sábado e Domingo: 07h às 20h"].
 * Dias sem horário aparecem como "fechado".
 */
export function formatSchedule(schedule) {
  const label = d =>
    (schedule[d] || []).map(([s, e]) => `${formatTime(s)} às ${formatTime(e)}`).join(' e ') || 'fechado';

  const groups = [];
  for (const d of WEEK_ORDER) {
    const text = label(d);
    const last = groups.at(-1);
    if (last && last.text === text) last.days.push(d);
    else groups.push({ text, days: [d] });
  }

  return groups.map(({ text, days }) => {
    const first = DAY_NAMES[days[0]];
    const lastDay = DAY_NAMES[days.at(-1)];
    const range = days.length === 1 ? first : days.length === 2 ? `${first} e ${lastDay}` : `${first} a ${lastDay}`;
    return `${range}: ${text}`;
  });
}
