import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { GrammarGuide } from './GrammarGuide';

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
