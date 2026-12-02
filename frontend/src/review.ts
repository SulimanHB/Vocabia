import type { Word } from './model';

const dayStart = (date: Date) => { const copy = new Date(date); copy.setHours(0, 0, 0, 0); return copy; };

// Toca repasar si nunca se ha estudiado o si su fecha cae hoy o antes: cuenta el día local, no la hora exacta.
export function isDueToday(dueAt: string | null | undefined, now = new Date()) {
  return !dueAt || dayStart(new Date(dueAt)) <= dayStart(now);
}

// Días de calendario hasta el próximo repaso de las palabras que no tocan hoy; null si no queda ninguna.
export function daysUntilNextReview(words: Pick<Word, 'dueAt'>[], now = new Date()) {
  const days = words.filter(word => !isDueToday(word.dueAt, now))
    .map(word => Math.round((dayStart(new Date(word.dueAt!)).getTime() - dayStart(now).getTime()) / 86_400_000));
  return days.length ? Math.min(...days) : null;
}
