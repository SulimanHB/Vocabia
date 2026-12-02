import { useState, type FormEvent } from 'react';
import { irregularVerbs } from './grammarTopics';
import { shuffle } from './shuffle';
import { matchesStudyAnswer } from './studyAnswers';
import { WordAudioButton } from './WordAudioButton';

const quizSize = 5;
// «was / were» se lee como «was, were» para que la voz no diga «barra».
const spoken = (forms: string[]) => forms.join(', ').replaceAll(' / ', ', ');

export function IrregularVerbs() {
  const [quiz, setQuiz] = useState<typeof irregularVerbs | null>(null);
  const [index, setIndex] = useState(0);
  const [past, setPast] = useState('');
  const [participle, setParticiple] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const verb = quiz?.[index];

  function start() {
    setQuiz(shuffle(irregularVerbs).slice(0, quizSize));
    setIndex(0); setPast(''); setParticiple(''); setResult(null); setScore(0);
  }

  function check(event: FormEvent) {
    event.preventDefault();
    if (!verb || result !== null) return;
    const correct = matchesStudyAnswer(past, verb[1], 'en') && matchesStudyAnswer(participle, verb[2], 'en');
    setResult(correct);
    if (correct) setScore(value => value + 1);
  }

  function next() { setIndex(value => value + 1); setPast(''); setParticiple(''); setResult(null); }

  return <>
    <p>Los verbos irregulares no forman el pasado con -ed: hay que aprenderse el pasado simple y el participio (el que va con have en el presente perfecto).</p>
    <div className="irregular-quiz">
      {quiz === null ? <button type="button" className="secondary" onClick={start}>Ponerme a prueba ({quizSize} verbos)</button>
        : !verb ? <><p role="status"><strong>{score} de {quiz.length}</strong> verbos correctos.</p>
          <button type="button" className="secondary" onClick={start}>Otra ronda</button></>
        : <form onSubmit={check}>
          <p>{index + 1} de {quiz.length}: <strong lang="en">{verb[0]}</strong> ({verb[3]})</p>
          <div className="irregular-inputs">
            <label>Pasado simple<input lang="en" value={past} autoComplete="off" spellCheck={false} disabled={result !== null} onChange={event => setPast(event.target.value)} /></label>
            <label>Participio<input lang="en" value={participle} autoComplete="off" spellCheck={false} disabled={result !== null} onChange={event => setParticiple(event.target.value)} /></label>
          </div>
          {result === null ? <button type="submit" className="primary" disabled={!past.trim() || !participle.trim()}>Comprobar</button> : <>
            <p className={`practice-feedback ${result ? 'is-correct' : 'is-different'}`} role="status">
              {result ? '¡Correcto!' : 'No del todo.'} <span lang="en">{verb[0]} → {verb[1]} → {verb[2]}</span></p>
            <button type="button" className="primary" onClick={next}>{index + 1 === quiz.length ? 'Ver resultado' : 'Siguiente verbo'}</button>
          </>}
        </form>}
    </div>
    <div className="irregular-table-wrap" tabIndex={0} role="region" aria-label="Tabla de verbos irregulares"><table className="irregular-table">
      <thead><tr><th scope="col"><span className="sr-only">Escuchar</span></th><th scope="col">Base</th><th scope="col">Pasado</th><th scope="col">Participio</th><th scope="col">Significado</th></tr></thead>
      <tbody>{irregularVerbs.map(([base, pastForm, participleForm, meaning]) => <tr key={base}>
        <td><WordAudioButton text={spoken([base, pastForm, participleForm])} language="en" interfaceLanguage="es" compact /></td>
        <td lang="en"><strong>{base}</strong></td><td lang="en">{pastForm}</td><td lang="en">{participleForm}</td><td>{meaning}</td>
      </tr>)}</tbody>
    </table></div>
  </>;
}
