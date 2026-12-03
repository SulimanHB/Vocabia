import { useRef, useState, type TouchEvent } from 'react';
import { grammarGuide } from './grammarTopics';
import { WordAudioButton } from './WordAudioButton';
import { IrregularVerbs } from './IrregularVerbs';

// shortcut: solo existe la guía de inglés explicada en español; si hacen falta otras parejas, mover el texto a un Record por idioma.
const chapters = [...grammarGuide.map(topic => topic.title), 'Verbos irregulares'];
// «you · your (plural)» se lee sin los puntos ni la aclaración.
const spoken = (text: string) => text.replace(/\s*\(.*?\)/g, '').replaceAll(' · ', ', ');

function chapterFromHash() {
  const number = Number(/^#tema-(\d+)$/.exec(window.location.hash)?.[1]);
  return number >= 1 && number <= chapters.length ? number - 1 : 0;
}

export function GrammarPage() {
  const [chapter, setChapter] = useState(chapterFromHash);
  const [turn, setTurn] = useState<'next' | 'previous' | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const touchStart = useRef<number | null>(null);
  const topic = grammarGuide[chapter];

  function open(next: number) {
    if (next < 0 || next >= chapters.length || next === chapter) return;
    setTurn(next > chapter ? 'next' : 'previous');
    setChapter(next);
    window.history.replaceState(null, '', `#tema-${next + 1}`);
    // El foco va al título para que el lector de pantalla anuncie el capítulo nuevo,
    // y la vista sube al principio de la página si se pasó desde abajo.
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      const page = heading.current?.closest('article');
      if (page && page.getBoundingClientRect().top < 0) {
        page.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    });
  }

  function swipe(event: TouchEvent) {
    const start = touchStart.current;
    touchStart.current = null;
    if (start === null) return;
    const distance = event.changedTouches[0].clientX - start;
    if (Math.abs(distance) > 60) open(chapter + (distance < 0 ? 1 : -1));
  }

  return <div lang="es">
    <section className="study-page-intro grammar-intro">
      <h1>Gramática inglesa</h1>
      <p>Cuándo usar cada forma, cómo se construye y sus traducciones, con ejemplos que puedes escuchar.</p>
    </section>
    <div className="grammar-book">
      <nav className="grammar-index" aria-label="Capítulos">
        <ol>{chapters.map((title, index) => <li key={title}>
          <button type="button" aria-current={index === chapter ? 'page' : undefined} onClick={() => open(index)}>
            <span className="grammar-index-number">{index + 1}</span>{title}</button>
        </li>)}</ol>
      </nav>
      <article key={chapter} className={`grammar-page${turn ? ` turn-${turn}` : ''}`} aria-labelledby="grammar-chapter-title"
        onTouchStart={event => { touchStart.current = event.touches[0].clientX; }} onTouchEnd={swipe}>
        <p className="grammar-chapter-number">Capítulo {chapter + 1} de {chapters.length}</p>
        <h2 id="grammar-chapter-title" ref={heading} tabIndex={-1}>{topic?.title ?? 'Verbos irregulares'}</h2>
        {topic ? <>
          <p className="grammar-when">{topic.intro}</p>
          {topic.form && <p className="grammar-form"><strong>Cómo se forma:</strong> {topic.form}</p>}
          {topic.words && <table className="grammar-words">
            <thead><tr><th scope="col"><span className="sr-only">Escuchar</span></th><th scope="col">Inglés</th><th scope="col">Español</th></tr></thead>
            <tbody>{topic.words.map(([english, spanish]) => <tr key={english}>
              <td><WordAudioButton text={spoken(english)} language="en" interfaceLanguage="es" compact /></td>
              <td lang="en"><strong>{english}</strong></td><td>{spanish}</td>
            </tr>)}</tbody>
          </table>}
          <h3>Cuándo se usa</h3>
          <ol className="grammar-uses">{topic.uses.map(use => <li key={use.when}>
            <h4>{use.when}</h4>
            {use.explanation && <p>{use.explanation}</p>}
            <ul className="grammar-examples">{use.examples.map(([english, spanish]) => <li key={english}>
              <WordAudioButton text={english} language="en" interfaceLanguage="es" compact />
              <span><strong lang="en">{english}</strong><br />{spanish}</span>
            </li>)}</ul>
          </li>)}</ol>
          {topic.tip && <p className="grammar-tip"><strong>Ojo:</strong> {topic.tip}</p>}
        </> : <IrregularVerbs />}
        <div className="grammar-page-turn">
          <button type="button" className="secondary" disabled={chapter === 0} onClick={() => open(chapter - 1)}>
            <span aria-hidden="true">←</span> Anterior</button>
          <span className="grammar-folio" aria-hidden="true">{chapter + 1}</span>
          <button type="button" className="secondary" disabled={chapter === chapters.length - 1} onClick={() => open(chapter + 1)}>
            Siguiente <span aria-hidden="true">→</span></button>
        </div>
      </article>
    </div>
  </div>;
}
