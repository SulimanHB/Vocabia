import { useRef } from 'react';
import { grammarGuide } from './grammarTopics';
import { WordAudioButton } from './WordAudioButton';
import { IrregularVerbs } from './IrregularVerbs';

// shortcut: solo existe la guía de inglés explicada en español; si hacen falta otras parejas, mover el texto a un Record por idioma.
export function GrammarGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className="language-button grammar-button" aria-haspopup="dialog" title="Guía de gramática inglesa"
      aria-label="Guía de gramática inglesa" onClick={() => dialog.current?.showModal()}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /><path d="M8 7.5h8M8 11h6" /></svg>
      <span>Gramática</span>
    </button>
    <dialog ref={dialog} className="grammar-dialog" aria-labelledby="grammar-title" lang="es">
      <div className="dialog-heading"><h2 id="grammar-title">Gramática inglesa</h2>
        <button className="close-button" aria-label="Cerrar la guía de gramática" onClick={() => dialog.current?.close()}>×</button></div>
      <p className="form-help">Cuándo usar cada forma, cómo se construye y ejemplos que puedes escuchar.</p>
      {grammarGuide.map(topic => <details key={topic.title} className="grammar-topic">
        <summary>{topic.title}</summary>
        <p>{topic.when}</p>
        {topic.form && <p><strong>Cómo se forma:</strong> {topic.form}</p>}
        <ul className="grammar-examples">{topic.examples.map(([english, spanish]) => <li key={english}>
          <WordAudioButton text={english} language="en" interfaceLanguage="es" compact />
          <span><strong lang="en">{english}</strong><br />{spanish}</span>
        </li>)}</ul>
        {topic.tip && <p className="grammar-tip">{topic.tip}</p>}
      </details>)}
      <details className="grammar-topic"><summary>Verbos irregulares (50 más usados)</summary><IrregularVerbs /></details>
    </dialog>
  </>;
}
