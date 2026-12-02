import { expect, it } from 'vitest';
import { daysUntilNextReview, isDueToday } from './review';

const now = new Date(2026, 11, 2, 10, 0);
const at = (day: number, hour: number) => new Date(2026, 11, day, hour, 0).toISOString();

it('una palabra toca durante todo el día de su repaso, no desde la hora exacta', () => {
  expect(isDueToday(null, now)).toBe(true);
  expect(isDueToday(at(1, 22), now)).toBe(true);
  expect(isDueToday(at(2, 23), now)).toBe(true);
  expect(isDueToday(at(3, 0), now)).toBe(false);
});

it('calcula los días hasta el repaso más cercano de las que no tocan hoy', () => {
  expect(daysUntilNextReview([{ dueAt: at(9, 8) }, { dueAt: at(3, 23) }, { dueAt: null }], now)).toBe(1);
  expect(daysUntilNextReview([{ dueAt: null }, { dueAt: at(2, 9) }], now)).toBeNull();
});
