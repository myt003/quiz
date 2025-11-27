// Simple quiz engine -- edit the `questions` array to customize the quiz content.
// Each question: { text: 'Question?', choices: ['A','B','C'], correct: 1 }

const questions = [
  {
    text: "Quel est l'objectif principal d'un CV selon la présentation ?",
    choices: ["Lister toutes les expériences", "Obtenir un entretien", "Donner une biographie complète", "Raconter sa vie personnelle"],
    correct: 1
  },
  {
    text: "Quelle méthode est recommandée pour structurer une réponse en entretien ?",
    choices: ["Méthode STAR", "Méthode SMART", "Méthode SWOT", "Méthode GROW"],
    correct: 0
  },
  {
    text: "Quel est le rôle principal d'une lettre de motivation ?",
    choices: ["Réécrire le CV", "Se présenter à l'entreprise et expliquer sa motivation", "Parler de ses hobbies", "Décrire son salaire souhaité"],
    correct: 1
  },
  {
    text: "Quel réseau social professionnel la présentation souligne-t-elle comme important ?",
    choices: ["LinkedIn", "Instagram", "Twitter", "TikTok"],
    correct: 0
  },
  {
    text: "Quel conseil est donné pour le suivi après un entretien ?",
    choices: ["Ne jamais relancer", "Envoyer un message de remerciement et de suivi", "Changer d'adresse email", "Réécrire le CV"],
    correct: 1
  },
  {
    text: "Qu'est-ce que le 'personal branding' tel que décrit dans la présentation ?",
    choices: ["Un CV moderne", "La manière dont vous vous présentez en ligne et en personne", "Une carte de visite", "Une lettre de recommandation"],
    correct: 1
  },
  {
    text: "Comment la présentation conseille-t-elle de repérer les offres pertinentes ?",
    choices: ["Postuler à toutes les offres", "Cibler les offres compatibles avec ses compétences et ses objectifs", "Se limiter aux offres locales", "Attendre les offres d'entreprise uniquement"],
    correct: 1
  },
  {
    text: "Quel élément est recommandé d'inclure dans l'en-tête du CV ?",
    choices: ["Coordonnées (email, téléphone)", "Liste complète des emplois depuis l'enfance", "Photos de vacances", "Les hobbies uniquement"],
    correct: 0
  },
  {
    text: "Quelle stratégie la présentation propose pour se préparer à l'entretien ?",
    choices: ["Improviser", "Préparer des exemples concrets et pratiquer ses réponses", "Arriver sans préparation", "Parler seulement du salaire"],
    correct: 1
  },
  {
    text: "Quel conseil la présentation donne-t-elle lors de la négociation du salaire ?",
    choices: ["Accepter la première offre", "Connaître sa valeur et justifier ses attentes", "Révéler ses exigences financières sans argument", "Éviter toute discussion du salaire"],
    correct: 1
  }
];

// Runtime state
let currentQ = 0;
let score = 0;
let selected = null;

// DOM refs
const qIndexEl = document.getElementById('qIndex');
const qTotalEl = document.getElementById('qTotal');
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const resultEl = document.getElementById('result');

qTotalEl.textContent = questions.length;

function renderQuestion() {
  selected = null;
  nextBtn.disabled = true;
  resultEl.hidden = true;
  const q = questions[currentQ];
  qIndexEl.textContent = currentQ + 1;
  questionEl.textContent = q.text;
  answersEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const li = document.createElement('li');
    li.tabIndex = 0; // keyboard focus
    li.setAttribute('role', 'button');
    li.setAttribute('aria-pressed', 'false');
    li.textContent = choice;
    li.addEventListener('click', () => select(i));
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); } });
    // Ensure pointer events are re-enabled (restores clicks each question)
    li.style.pointerEvents = 'auto';
    answersEl.appendChild(li);
  });
  // Update the next button label for the last question
  nextBtn.textContent = (currentQ === questions.length - 1) ? 'Terminer' : 'Suivant';
}

function select(i) {
  selected = i;
  Array.from(answersEl.children).forEach((li, idx) => {
    li.setAttribute('aria-pressed', idx === i ? 'true' : 'false');
  });
  nextBtn.disabled = false;
}

function next() {
  if (selected == null) return;
  const q = questions[currentQ];
  const chosen = selected;
  const correct = q.correct;
  // mark answers visually
  Array.from(answersEl.children).forEach((li, idx) => {
    li.classList.remove('correct','incorrect');
    if (idx === correct) li.classList.add('correct');
    if (idx === chosen && chosen !== correct) li.classList.add('incorrect');
    li.setAttribute('aria-pressed', 'false');
  });
  // Prevent further selection until the next question
  Array.from(answersEl.children).forEach(li => { li.style.pointerEvents = 'none'; });

  if (chosen === correct) score++;
  // Move on after short delay so users can see the correct answer
  currentQ++;
  if (currentQ >= questions.length) {
    // show results and a restart button
    setTimeout(showResults, 800);
  } else {
    setTimeout(renderQuestion, 800);
  }
}

function showResults() {
  resultEl.hidden = false;
  resultEl.innerHTML = `<strong>Résultat :</strong> ${score}/${questions.length} (${Math.round((score/questions.length)*100)}%)`;
  restartBtn.hidden = false;
  nextBtn.disabled = true;
  nextBtn.hidden = true;
}

function restart() {
  currentQ = 0; score = 0; selected = null;
  restartBtn.hidden = true;
  renderQuestion();
  nextBtn.hidden = false;
}

nextBtn.addEventListener('click', () => next());
restartBtn.addEventListener('click', () => restart());

// Initialize the quiz
window.addEventListener('load', () => renderQuestion());
