import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Word, WordInput } from './model';
import { canSpeak, speakText, stopSpeaking } from './speech';
import { shuffle } from './shuffle';
import { normalizeDictation } from './studyAnswers';

export const dictationText: Record<WordInput['sourceLanguage'], {
  start: string; hint: string; title: string; play: string; slow: string; label: string; check: string; correct: string;
  different: string; answer: string; meaning: string; next: string; results: string; score: string; again: string;
  none: string; unsupported: string; speechError: string; progress: string;
}> = {
  es: { start: 'Dictado de frases', hint: 'Escucha una frase de tus ejemplos y escríbela.', title: 'Escucha y escribe la frase', play: 'Escuchar frase', slow: 'Escuchar despacio', label: 'Lo que has oído', check: 'Comprobar', correct: '¡Correcto!', different: 'No coincide del todo.', answer: 'La frase era', meaning: 'Significa', next: 'Siguiente frase', results: 'Resultado', score: '{correct} de {total} frases correctas', again: 'Nuevo dictado', none: 'Estas palabras no tienen frases de ejemplo traducidas.', unsupported: 'Este navegador no ofrece reproducción de voz.', speechError: 'No se pudo reproducir la frase.', progress: '{current} de {total}' },
  en: { start: 'Sentence dictation', hint: 'Listen to a sentence from your examples and type it.', title: 'Listen and type the sentence', play: 'Play sentence', slow: 'Play slowly', label: 'What you heard', check: 'Check', correct: 'Correct!', different: 'Not quite right.', answer: 'The sentence was', meaning: 'Meaning', next: 'Next sentence', results: 'Result', score: '{correct} of {total} sentences correct', again: 'New dictation', none: 'These words have no translated example sentences.', unsupported: 'This browser cannot play speech.', speechError: 'Could not play the sentence.', progress: '{current} of {total}' },
  fr: { start: 'Dictée de phrases', hint: 'Écoutez une phrase de vos exemples et écrivez-la.', title: 'Écoutez et écrivez la phrase', play: 'Écouter la phrase', slow: 'Écouter lentement', label: 'Ce que vous avez entendu', check: 'Vérifier', correct: 'Bonne réponse !', different: 'Pas tout à fait.', answer: 'La phrase était', meaning: 'Sens', next: 'Phrase suivante', results: 'Résultat', score: '{correct} phrases correctes sur {total}', again: 'Nouvelle dictée', none: 'Ces mots n’ont pas de phrases d’exemple traduites.', unsupported: 'Ce navigateur ne peut pas lire à voix haute.', speechError: 'Lecture de la phrase impossible.', progress: '{current} sur {total}' },
  de: { start: 'Satzdiktat', hint: 'Hör dir einen Satz aus deinen Beispielen an und schreib ihn.', title: 'Hör zu und schreib den Satz', play: 'Satz anhören', slow: 'Langsam anhören', label: 'Was du gehört hast', check: 'Prüfen', correct: 'Richtig!', different: 'Nicht ganz richtig.', answer: 'Der Satz war', meaning: 'Bedeutung', next: 'Nächster Satz', results: 'Ergebnis', score: '{correct} von {total} Sätzen richtig', again: 'Neues Diktat', none: 'Diese Wörter haben keine übersetzten Beispielsätze.', unsupported: 'Dieser Browser kann nicht vorlesen.', speechError: 'Der Satz konnte nicht abgespielt werden.', progress: '{current} von {total}' },
  it: { start: 'Dettato di frasi', hint: 'Ascolta una frase dei tuoi esempi e scrivila.', title: 'Ascolta e scrivi la frase', play: 'Ascolta la frase', slow: 'Ascolta lentamente', label: 'Quello che hai sentito', check: 'Verifica', correct: 'Corretto!', different: 'Non del tutto.', answer: 'La frase era', meaning: 'Significa', next: 'Frase successiva', results: 'Risultato', score: '{correct} frasi corrette su {total}', again: 'Nuovo dettato', none: 'Queste parole non hanno frasi di esempio tradotte.', unsupported: 'Questo browser non può leggere ad alta voce.', speechError: 'Impossibile riprodurre la frase.', progress: '{current} di {total}' },
  pt: { start: 'Ditado de frases', hint: 'Ouve uma frase dos teus exemplos e escreve-a.', title: 'Ouve e escreve a frase', play: 'Ouvir frase', slow: 'Ouvir devagar', label: 'O que ouviste', check: 'Verificar', correct: 'Correto!', different: 'Não está bem igual.', answer: 'A frase era', meaning: 'Significa', next: 'Frase seguinte', results: 'Resultado', score: '{correct} de {total} frases certas', again: 'Novo ditado', none: 'Estas palavras não têm frases de exemplo traduzidas.', unsupported: 'Este navegador não consegue ler em voz alta.', speechError: 'Não foi possível reproduzir a frase.', progress: '{current} de {total}' },
  ja: { start: '文の書き取り', hint: '例文を聞いて書き取ります。', title: '聞いて文を書く', play: '文を聞く', slow: 'ゆっくり聞く', label: '聞こえた文', check: '確認', correct: '正解！', different: '少し違います。', answer: '正しい文', meaning: '意味', next: '次の文', results: '結果', score: '{total}文中{correct}文正解', again: '新しい書き取り', none: 'これらの単語には訳付きの例文がありません。', unsupported: 'このブラウザーでは音声を再生できません。', speechError: '文を再生できませんでした。', progress: '{total}問中{current}問目' },
};

// Una ronda corta: el ejemplo traducido está en el idioma que se estudia.
const roundSize = 10;
const slowRate = 0.5;

function makeDeck(words: Word[]) {
  const sentences = words.flatMap(word => word.examples.filter(example => example.text.trim() && example.translation.trim()));
  return shuffle(sentences).slice(0, roundSize);
}

export function DictationExercise({ words, language, studyLanguage }: {
  words: Word[]; language: WordInput['sourceLanguage']; studyLanguage: WordInput['targetLanguage'];
}) {
  const [deck, setDeck] = useState(() => makeDeck(words));
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [audioError, setAudioError] = useState(false);
  const activeSpeech = useRef<SpeechSynthesisUtterance | null>(null);
  const text = dictationText[language];
  const supported = canSpeak();
  const sentence = deck[index];

  useEffect(() => () => { activeSpeech.current = null; stopSpeaking(); }, [index]);

  function play(rate?: number) {
    if (!sentence) return;
    setAudioError(false);
    let utterance: SpeechSynthesisUtterance | null = null;
    utterance = speakText(sentence.translation, studyLanguage, () => {
      if (activeSpeech.current === utterance) setAudioError(true);
    }, rate);
    activeSpeech.current = utterance;
    if (!utterance) setAudioError(true);
  }

  function check(event: FormEvent) {
    event.preventDefault();
    if (!sentence || checked !== null || !answer.trim()) return;
    const correct = normalizeDictation(answer, studyLanguage) === normalizeDictation(sentence.translation, studyLanguage);
    setChecked(correct);
    if (correct) setCorrectCount(count => count + 1);
  }

  function next() {
    setIndex(value => value + 1);
    setAnswer('');
    setChecked(null);
    setAudioError(false);
  }

  function restart() {
    setDeck(makeDeck(words));
    setIndex(0);
    setAnswer('');
    setChecked(null);
    setCorrectCount(0);
    setAudioError(false);
  }

  if (deck.length === 0) return <section className="practice-card listening-card" aria-label={text.start}><h3>{text.title}</h3><p>{text.none}</p></section>;
  if (!sentence) return <section className="practice-card practice-summary" aria-label={text.start}>
    <h3>{text.results}</h3><p>{text.score.replace('{correct}', String(correctCount)).replace('{total}', String(deck.length))}</p>
    <button type="button" className="primary" onClick={restart}>{text.again}</button>
  </section>;

  return <section className="practice-card listening-card dictation-card" aria-label={text.start}>
    <p className="practice-progress">{text.progress.replace('{current}', String(index + 1)).replace('{total}', String(deck.length))}</p>
    <h3>{text.title}</h3>
    {!supported && <p className="study-save-error" role="alert">{text.unsupported}</p>}
    <div className="practice-actions">
      <button type="button" className="primary listening-play" disabled={!supported} onClick={() => play()}><span aria-hidden="true">♪</span> {text.play}</button>
      <button type="button" className="secondary" disabled={!supported} onClick={() => play(slowRate)}>{text.slow}</button>
    </div>
    {audioError && <p className="study-save-error" role="alert">{text.speechError}</p>}
    <form onSubmit={check} className="dictation-form">
      <label>{text.label}<input lang={studyLanguage} value={answer} autoComplete="off" spellCheck={false} disabled={checked !== null}
        onChange={event => setAnswer(event.target.value)} /></label>
      {checked === null && <button type="submit" className="primary" disabled={!answer.trim()}>{text.check}</button>}
    </form>
    {checked !== null && <>
      <p className={`practice-feedback ${checked ? 'is-correct' : 'is-different'}`} role="status">{checked ? text.correct : text.different}</p>
      <p className="listening-answer">{text.answer}: <strong lang={studyLanguage}>{sentence.translation}</strong></p>
      <p className="listening-answer">{text.meaning}: <span lang={language}>{sentence.text}</span></p>
      <button type="button" className="primary" onClick={next}>{index + 1 === deck.length ? text.results : text.next}</button>
    </>}
  </section>;
}
