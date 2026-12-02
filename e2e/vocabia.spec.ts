import { expect, test } from '@playwright/test';

// Cualquier error de JavaScript en la página hace fallar la prueba.
let errors: string[] = [];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', error => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

test('añade una palabra y la encuentra en el diccionario', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Añadir palabra' }).first().click();
  const form = page.getByRole('dialog');
  await form.getByLabel(/^Palabra o expresión/).fill('madrugar');
  await form.getByLabel(/^Traducción \*/).fill('to get up early');
  await form.getByLabel('Ejemplo 1', { exact: true }).fill('Mañana tengo que madrugar.');
  await form.getByLabel('Traducción del ejemplo 1').fill('Tomorrow I have to get up early.');
  await form.getByRole('button', { name: 'Guardar palabra' }).click();
  await expect(form).toBeHidden();
  await page.getByRole('searchbox', { name: 'Buscar palabra o traducción' }).fill('madrugar');
  await expect(page.getByRole('heading', { name: 'madrugar' })).toBeVisible();
});

test('«Repasar hoy» se vacía al saberse todas las palabras de una colección', async ({ page }) => {
  await page.goto('/estudio');
  await page.getByRole('button', { name: /^Viajes/ }).click();
  await page.getByRole('button', { name: 'Repasar hoy (4)' }).click();
  // La ronda mezcla palabras y frases de ejemplo; solo las palabras tienen «La sabía».
  const reveal = page.getByRole('button', { name: 'Mostrar respuesta' });
  for (let i = 0; i < 40 && await reveal.isVisible(); i++) {
    await reveal.click();
    const known = page.getByRole('button', { name: 'La sabía' });
    if (await known.isVisible()) await known.click();
    await page.getByRole('button', { name: /Siguiente pregunta|Ver resumen/ }).click();
  }
  await expect(page.getByText('¡Repaso de hoy completado!')).toBeVisible();
  await page.getByRole('button', { name: 'Volver a Estudio' }).click();
  await expect(page.getByRole('button', { name: 'Repasar hoy (0)' })).toBeDisabled();
  await expect(page.getByText('Nada pendiente para hoy. Próximo repaso: mañana.')).toBeVisible();
});

test('dictado: escribe la frase que suena y la corrige', async ({ page }) => {
  await page.goto('/estudio');
  await page.getByRole('button', { name: 'Dictado de frases' }).click();
  await page.getByLabel('Lo que has oído').fill('respuesta equivocada');
  await page.getByRole('button', { name: 'Comprobar' }).click();
  await expect(page.getByText('No coincide del todo.')).toBeVisible();
  await expect(page.getByText(/^La frase era:/)).toBeVisible();
});

test('guía de gramática con test de verbos irregulares', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Guía de gramática inglesa' }).click();
  const guide = page.getByRole('dialog', { name: 'Gramática inglesa' });
  await guide.getByText('Verbos irregulares (50 más usados)').click();
  await expect(guide.getByRole('row')).toHaveCount(51);
  await guide.getByRole('button', { name: 'Ponerme a prueba (5 verbos)' }).click();
  await guide.getByLabel('Pasado simple').fill('x');
  await guide.getByLabel('Participio').fill('x');
  await guide.getByRole('button', { name: 'Comprobar' }).click();
  await expect(guide.getByRole('status')).toContainText('No del todo.');
});
