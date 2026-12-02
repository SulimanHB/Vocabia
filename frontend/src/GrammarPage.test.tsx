import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { irregularVerbs } from './grammarTopics';
import { GrammarPage } from './GrammarPage';

afterEach(() => { vi.restoreAllMocks(); window.history.replaceState(null, '', '/'); });

it('pasa de capítulo, recuerda el capítulo en la dirección y muestra la tabla de traducciones', async () => {
  const user = userEvent.setup();
  render(<GrammarPage />);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Pronombres personales y posesivos');
  expect(screen.getByRole('cell', { name: 'yo · me (a mí) · mi · mío' })).toBeVisible();
  expect(screen.getByRole('button', { name: /Anterior/ })).toBeDisabled();
  await user.click(screen.getByRole('button', { name: /Siguiente/ }));
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('This, that, these, those');
  expect(window.location.hash).toBe('#tema-2');
  await user.click(screen.getByRole('button', { name: /Presente perfecto/ }));
  expect(screen.getByText('I have been to Japan.')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Escuchar: I have been to Japan.' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Presente perfecto/ })).toHaveAttribute('aria-current', 'page');
  await user.click(screen.getByRole('button', { name: /Would/ }));
  expect(screen.getByRole('heading', { level: 4, name: 'Situaciones imaginarias' })).toBeVisible();
  expect(screen.getByText('Si tuviera más tiempo, aprendería japonés.')).toBeVisible();
  expect(screen.getByRole('button', { name: /Pasado perfecto/ })).toBeInTheDocument();
});

it('abre el capítulo que indica la dirección', () => {
  window.history.replaceState(null, '', '/gramatica#tema-3');
  render(<GrammarPage />);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('There is / there are');
});

it('pone a prueba los verbos irregulares y acepta las formas alternativas', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const user = userEvent.setup();
  render(<GrammarPage />);
  await user.click(screen.getByRole('button', { name: /Verbos irregulares/ }));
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
