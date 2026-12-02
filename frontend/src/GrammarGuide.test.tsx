import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { irregularVerbs } from './grammarTopics';
import { GrammarGuide } from './GrammarGuide';

afterEach(() => { vi.restoreAllMocks(); });
HTMLDialogElement.prototype.showModal = function () { this.open = true; };

it('abre la guía y muestra cuándo usar cada tiempo con ejemplos', async () => {
  const user = userEvent.setup();
  render(<GrammarGuide />);
  await user.click(screen.getByRole('button', { name: 'Guía de gramática inglesa' }));
  expect(screen.getByRole('dialog', { name: 'Gramática inglesa' })).toBeVisible();
  await user.click(screen.getByText('Presente perfecto'));
  expect(screen.getByText('I have been to Japan.')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Escuchar: I have been to Japan.' })).toBeInTheDocument();
});

it('pone a prueba los verbos irregulares y acepta las formas alternativas', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const user = userEvent.setup();
  render(<GrammarGuide />);
  await user.click(screen.getByRole('button', { name: 'Guía de gramática inglesa' }));
  await user.click(screen.getByText('Verbos irregulares (50 más usados)'));
  expect(screen.getAllByRole('row')).toHaveLength(51);
  await user.click(screen.getByRole('button', { name: 'Ponerme a prueba (5 verbos)' }));
  const base = screen.getByText(/1 de 5:/).querySelector('strong')?.textContent;
  const verb = irregularVerbs.find(([item]) => item === base)!;
  await user.type(screen.getByLabelText('Pasado simple'), verb[1].split(' / ').at(-1)!);
  await user.type(screen.getByLabelText('Participio'), `${verb[2].split(' / ')[0]}{Enter}`);
  expect(screen.getByRole('status')).toHaveTextContent('¡Correcto!');
  for (let i = 0; i < 4; i++) {
    await user.click(screen.getByRole('button', { name: /Siguiente verbo/ }));
    await user.type(screen.getByLabelText('Pasado simple'), 'x');
    await user.type(screen.getByLabelText('Participio'), 'x{Enter}');
  }
  await user.click(screen.getByRole('button', { name: 'Ver resultado' }));
  expect(screen.getByRole('status')).toHaveTextContent('1 de 5 verbos correctos.');
});
