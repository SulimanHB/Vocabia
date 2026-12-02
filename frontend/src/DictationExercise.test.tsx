import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { DictationExercise } from './DictationExercise';
import type { Word } from './model';

const word: Word = { id: 1, term: 'dormir', translation: 'sleep', sourceLanguage: 'es', targetLanguage: 'en', wordType: 'verb', notes: '',
  examples: [{ text: 'No puedo dormir.', translation: "I can't sleep." }] };

afterEach(() => { vi.unstubAllGlobals(); });

it('lee la frase en el idioma que estudias y acepta la respuesta sin puntuación ni mayúsculas', async () => {
  const speak = vi.fn();
  vi.stubGlobal('speechSynthesis', { speak, cancel: vi.fn() });
  vi.stubGlobal('SpeechSynthesisUtterance', class { lang = ''; rate = 1; constructor(public text: string) {} });
  const user = userEvent.setup();
  render(<DictationExercise words={[word, { ...word, id: 2, examples: [] }]} language="es" studyLanguage="en" />);
  expect(screen.getByText('1 de 1')).toBeVisible();
  expect(screen.queryByText("I can't sleep.")).not.toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Escuchar despacio' }));
  expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: "I can't sleep.", lang: 'en-US', rate: 0.5 }));
  await user.type(screen.getByLabelText('Lo que has oído'), 'i cant sleep');
  await user.click(screen.getByRole('button', { name: 'Comprobar' }));
  expect(screen.getByRole('status')).toHaveTextContent('¡Correcto!');
  expect(screen.getByText('No puedo dormir.')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Resultado' }));
  expect(screen.getByText('1 de 1 frases correctas')).toBeVisible();
});

it('avisa si no hay frases de ejemplo', () => {
  render(<DictationExercise words={[{ ...word, examples: [] }]} language="es" studyLanguage="en" />);
  expect(screen.getByText('Estas palabras no tienen frases de ejemplo traducidas.')).toBeVisible();
});

it('marca la frase como incorrecta si cambia una palabra', async () => {
  vi.stubGlobal('speechSynthesis', { speak: vi.fn(), cancel: vi.fn() });
  vi.stubGlobal('SpeechSynthesisUtterance', class { lang = ''; rate = 1; constructor(public text: string) {} });
  const user = userEvent.setup();
  render(<DictationExercise words={[word]} language="es" studyLanguage="en" />);
  await user.type(screen.getByLabelText('Lo que has oído'), 'I can sleep{Enter}');
  expect(screen.getByRole('status')).toHaveTextContent('No coincide del todo.');
  expect(screen.getByText("I can't sleep.")).toBeVisible();
});
