// Guía de gramática inglesa explicada en español: cada ejemplo es [inglés, traducción].
export interface GrammarTopic {
  title: string;
  when: string;
  form?: string;
  examples: [string, string][];
  tip?: string;
}

export const grammarGuide: GrammarTopic[] = [
  {
    title: 'Pronombres personales y posesivos',
    when: 'Sujeto (quién hace la acción): I, you, he, she, it, we, they. Objeto (a quién): me, you, him, her, it, us, them. Posesivo delante de un nombre: my, your, his, her, its, our, their. Posesivo sin nombre: mine, yours, his, hers, ours, theirs.',
    examples: [
      ['She calls me every day.', 'Ella me llama todos los días.'],
      ['This is our house.', 'Esta es nuestra casa.'],
      ['The book is mine.', 'El libro es mío.'],
    ],
    tip: 'En inglés el sujeto casi nunca se omite: «Llueve» es «It is raining».',
  },
  {
    title: 'This, that, these, those',
    when: 'This (singular) y these (plural) para lo que está cerca. That (singular) y those (plural) para lo que está lejos o es del pasado.',
    examples: [
      ['This coffee is hot.', 'Este café está caliente.'],
      ['Those mountains are beautiful.', 'Esas montañas son preciosas.'],
      ['That was a great day.', 'Ese fue un gran día.'],
    ],
  },
  {
    title: 'There is / there are',
    when: 'Para decir que algo existe o hay algo en un lugar. There is con singular, there are con plural.',
    examples: [
      ['There is a bank near here.', 'Hay un banco cerca de aquí.'],
      ['There are two chairs in the room.', 'Hay dos sillas en la habitación.'],
      ['Is there any milk?', '¿Hay leche?'],
    ],
  },
  {
    title: 'Preposiciones de lugar',
    when: 'In: dentro de un espacio (in the box, in Madrid). On: sobre una superficie (on the table). At: en un punto concreto (at the door, at home). Under: debajo. Next to: al lado. Between: entre dos cosas. In front of: delante. Behind: detrás.',
    examples: [
      ['The keys are on the table.', 'Las llaves están en la mesa.'],
      ['I am at the station.', 'Estoy en la estación.'],
      ['The cat is under the bed.', 'El gato está debajo de la cama.'],
    ],
  },
  {
    title: 'Presente simple',
    when: 'Hábitos, rutinas y verdades generales.',
    form: 'Sujeto + verbo (con he/she/it se añade -s). Negativa: do not / does not + verbo. Pregunta: Do / Does + sujeto + verbo.',
    examples: [
      ['I work from home.', 'Trabajo desde casa.'],
      ['She drinks tea in the morning.', 'Ella bebe té por la mañana.'],
      ['Does he speak English?', '¿Habla él inglés?'],
    ],
    tip: 'Palabras que lo acompañan: always, usually, often, sometimes, never, every day.',
  },
  {
    title: 'Presente continuo',
    when: 'Lo que pasa ahora mismo o planes ya decididos para un futuro cercano.',
    form: 'am / is / are + verbo con -ing.',
    examples: [
      ['I am reading a book.', 'Estoy leyendo un libro.'],
      ['They are playing outside.', 'Están jugando fuera.'],
      ['We are meeting tomorrow.', 'Nos vemos mañana.'],
    ],
    tip: 'Palabras que lo acompañan: now, right now, at the moment, today.',
  },
  {
    title: 'Pasado simple',
    when: 'Acciones terminadas en un momento concreto del pasado.',
    form: 'Verbos regulares: añaden -ed (worked, played). Irregulares: tienen forma propia (go → went, see → saw, buy → bought). Negativa y pregunta con did / did not + verbo en forma base.',
    examples: [
      ['I visited London last year.', 'Visité Londres el año pasado.'],
      ['She went to the cinema yesterday.', 'Ella fue al cine ayer.'],
      ['Did you see the match?', '¿Viste el partido?'],
    ],
    tip: 'Palabras que lo acompañan: yesterday, last week, ago, in 2020. Después de did el verbo va sin -ed: «Did you work?», no «Did you worked?».',
  },
  {
    title: 'Presente perfecto',
    when: 'Experiencias sin decir cuándo, acciones que empezaron en el pasado y siguen, o acciones recientes que importan ahora.',
    form: 'have / has + participio (worked, seen, been, done).',
    examples: [
      ['I have been to Japan.', 'He estado en Japón.'],
      ['She has lived here for five years.', 'Ella vive aquí desde hace cinco años.'],
      ['I have just finished my homework.', 'Acabo de terminar los deberes.'],
    ],
    tip: 'Palabras que lo acompañan: ever, never, already, yet, just, for, since. Si dices cuándo pasó (yesterday, last year), usa el pasado simple: «I saw it yesterday», no «I have seen it yesterday».',
  },
  {
    title: 'Futuro: will y going to',
    when: 'Will: decisiones del momento, promesas y predicciones. Going to: planes ya decididos y predicciones con pruebas.',
    form: 'will + verbo. am / is / are going to + verbo.',
    examples: [
      ['I will help you.', 'Te ayudaré.'],
      ['We are going to travel in summer.', 'Vamos a viajar en verano.'],
      ['Look at those clouds. It is going to rain.', 'Mira esas nubes. Va a llover.'],
    ],
  },
];

// Los 50 verbos irregulares más habituales: [base, pasado, participio, significado].
// « / » separa formas válidas: «got / gotten» (gotten es la forma americana).
export const irregularVerbs: [string, string, string, string][] = [
  ['be', 'was / were', 'been', 'ser, estar'], ['have', 'had', 'had', 'tener'], ['do', 'did', 'done', 'hacer'],
  ['say', 'said', 'said', 'decir'], ['go', 'went', 'gone', 'ir'], ['get', 'got', 'got / gotten', 'conseguir'],
  ['make', 'made', 'made', 'hacer, fabricar'], ['know', 'knew', 'known', 'saber, conocer'], ['think', 'thought', 'thought', 'pensar'],
  ['take', 'took', 'taken', 'tomar, llevar'], ['see', 'saw', 'seen', 'ver'], ['come', 'came', 'come', 'venir'],
  ['give', 'gave', 'given', 'dar'], ['find', 'found', 'found', 'encontrar'], ['tell', 'told', 'told', 'contar, decir'],
  ['become', 'became', 'become', 'convertirse'], ['leave', 'left', 'left', 'irse, dejar'], ['feel', 'felt', 'felt', 'sentir'],
  ['put', 'put', 'put', 'poner'], ['bring', 'brought', 'brought', 'traer'], ['begin', 'began', 'begun', 'empezar'],
  ['keep', 'kept', 'kept', 'guardar, mantener'], ['hold', 'held', 'held', 'sostener'], ['write', 'wrote', 'written', 'escribir'],
  ['stand', 'stood', 'stood', 'estar de pie'], ['hear', 'heard', 'heard', 'oír'], ['let', 'let', 'let', 'dejar, permitir'],
  ['mean', 'meant', 'meant', 'significar'], ['set', 'set', 'set', 'fijar, colocar'], ['meet', 'met', 'met', 'conocer, quedar'],
  ['run', 'ran', 'run', 'correr'], ['pay', 'paid', 'paid', 'pagar'], ['sit', 'sat', 'sat', 'sentarse'],
  ['speak', 'spoke', 'spoken', 'hablar'], ['lose', 'lost', 'lost', 'perder'], ['buy', 'bought', 'bought', 'comprar'],
  ['understand', 'understood', 'understood', 'entender'], ['read', 'read', 'read', 'leer'], ['spend', 'spent', 'spent', 'gastar, pasar (tiempo)'],
  ['grow', 'grew', 'grown', 'crecer'], ['win', 'won', 'won', 'ganar'], ['teach', 'taught', 'taught', 'enseñar'],
  ['eat', 'ate', 'eaten', 'comer'], ['drink', 'drank', 'drunk', 'beber'], ['sleep', 'slept', 'slept', 'dormir'],
  ['drive', 'drove', 'driven', 'conducir'], ['swim', 'swam', 'swum', 'nadar'], ['sing', 'sang', 'sung', 'cantar'],
  ['forget', 'forgot', 'forgotten', 'olvidar'], ['choose', 'chose', 'chosen', 'elegir'],
];
