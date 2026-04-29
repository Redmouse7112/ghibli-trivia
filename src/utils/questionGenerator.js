export function pickRandom(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

export function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Tipo A: Director
function makeDirectorQuestion(film, allFilms) {
  const correct = film.director;
  const others = allFilms
    .filter(f => f.id !== film.id)
    .map(f => f.director)
    .filter((d, i, self) => d !== correct && self.indexOf(d) === i); // únicos y distintos al correcto

  if (others.length < 3) return null;
  const wrongOptions = pickRandom(others, 3);
  const options = shuffle([correct, ...wrongOptions]);

  return {
    type: 'director',
    badge: '🎬 Director',
    question: `¿Quién dirigió "${film.title}"?`,
    options,
    correct,
  };
}

// Tipo B: Año
function makeYearQuestion(film, allFilms) {
  const correct = film.release_date;
  const others = allFilms
    .filter(f => f.id !== film.id)
    .map(f => f.release_date)
    .filter((y, i, self) => y !== correct && self.indexOf(y) === i);

  if (others.length < 3) return null;
  const wrongOptions = pickRandom(others, 3);
  const options = shuffle([correct, ...wrongOptions]);

  return {
    type: 'year',
    badge: '📅 Año',
    question: `¿En qué año fue lanzada "${film.title}"?`,
    options,
    correct,
  };
}

// Tipo C: RT Score
function makeScoreQuestion(film, allFilms) {
  const correct = `${film.rt_score}%`;
  const others = allFilms
    .filter(f => f.id !== film.id)
    .map(f => `${f.rt_score}%`)
    .filter((s, i, self) => s !== correct && self.indexOf(s) === i);

  if (others.length < 3) return null;
  const wrongOptions = pickRandom(others, 3);
  const options = shuffle([correct, ...wrongOptions]);

  return {
    type: 'score',
    badge: '🍅 RT Score',
    question: `¿Cuál es el Rotten Tomatoes Score de "${film.title}"?`,
    options,
    correct,
  };
}

// Tipo D: Personaje
function makeCharacterQuestion(person, allFilms) {
  const filmUrl = person.films?.[0];
  if (!filmUrl) return null;

  const filmId = filmUrl.split('/').pop();
  const correctFilm = allFilms.find(f => f.id === filmId);
  if (!correctFilm) return null;

  const others = allFilms
    .filter(f => f.id !== correctFilm.id)
    .map(f => f.title)
    .filter((t, i, self) => self.indexOf(t) === i);

  if (others.length < 3) return null;
  const wrongOptions = pickRandom(others, 3);
  const options = shuffle([correctFilm.title, ...wrongOptions]);

  return {
    type: 'character',
    badge: '👤 Personaje',
    question: `El personaje "${person.name}" aparece en...`,
    options,
    correct: correctFilm.title,
  };
}

// Tipo E: Duración
function makeDurationQuestion(allFilms) {
  const validFilms = allFilms.filter(
    f => f.running_time && !isNaN(parseInt(f.running_time))
  );
  if (validFilms.length < 2) return null;

  const [filmA, filmB] = pickRandom(validFilms, 2);
  const durationA = parseInt(filmA.running_time);
  const durationB = parseInt(filmB.running_time);

  if (durationA === durationB) return null;

  const correct = durationA > durationB ? filmA.title : filmB.title;

  return {
    type: 'duration',
    badge: '⏱️ Duración',
    question: `¿Cuál de estas dos películas es más larga?`,
    options: shuffle([filmA.title, filmB.title]),
    correct,
  };
}

// Generador principal
export function generateQuestions(films, people, count = 10, isSuddenDeath = false) {
  const totalNeeded = isSuddenDeath ? 30 : count;
  const questions = [];
  const seen = new Set();

  // Construir pool de factories
  const factories = [];

  films.forEach(film => {
    factories.push(() => makeDirectorQuestion(film, films));
    factories.push(() => makeYearQuestion(film, films));
    factories.push(() => makeScoreQuestion(film, films));
  });

  if (people && people.length > 0) {
    people.forEach(person => {
      factories.push(() => makeCharacterQuestion(person, films));
    });
  }

  for (let i = 0; i < 8; i++) {
    factories.push(() => makeDurationQuestion(films));
  }

  const shuffled = shuffle(factories);

  for (const factory of shuffled) {
    if (questions.length >= totalNeeded) break;

    const q = factory();
    if (!q) continue;

    // Clave única por tipo + pregunta
    const key = `${q.type}::${q.question}`;
    if (seen.has(key)) continue;
    seen.add(key);

    // Verificar que las opciones no tengan duplicados
    const uniqueOptions = new Set(q.options);
    if (uniqueOptions.size !== q.options.length) continue;

    // Verificar que la respuesta correcta esté en las opciones
    if (!q.options.includes(q.correct)) continue;

    questions.push(q);
  }

  return questions.slice(0, totalNeeded);
}