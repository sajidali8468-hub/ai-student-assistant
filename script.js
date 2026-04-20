const knowledgeBase = [
  {
    keywords: ['machine learning', 'ml', 'learning from data'],
    answer: 'Machine learning is a branch of artificial intelligence where systems learn patterns from data and use them to make predictions or decisions without being explicitly programmed for every case.'
  },
  {
    keywords: ['photosynthesis', 'plants make food'],
    answer: 'Photosynthesis is the process by which green plants use sunlight, water, and carbon dioxide to produce food and release oxygen.'
  },
  {
    keywords: ['database', 'dbms'],
    answer: 'A database is an organized collection of data, and a DBMS is software that helps store, manage, and retrieve that data efficiently.'
  },
  {
    keywords: ['network', 'computer network'],
    answer: 'A computer network is a group of connected devices that communicate and share resources such as files, printers, or internet access.'
  },
  {
    keywords: ['html'],
    answer: 'HTML stands for HyperText Markup Language. It is used to structure content on web pages, such as headings, paragraphs, links, and images.'
  },
  {
    keywords: ['css'],
    answer: 'CSS stands for Cascading Style Sheets. It controls the design and layout of web pages, including colors, spacing, and responsive styling.'
  },
  {
    keywords: ['javascript', 'js'],
    answer: 'JavaScript is a programming language used to add interactivity to websites, such as button actions, search, forms, and dynamic content updates.'
  }
];

const subjects = [
  {
    title: 'Artificial Intelligence',
    summary: 'AI focuses on building systems that can perform tasks requiring human-like intelligence, including reasoning, perception, decision-making, and learning.'
  },
  {
    title: 'Web Development',
    summary: 'Web development combines HTML for structure, CSS for design, and JavaScript for interactivity to build websites and web applications.'
  },
  {
    title: 'Biology',
    summary: 'Biology is the study of living organisms, including their structure, function, growth, evolution, and environment.'
  },
  {
    title: 'Databases',
    summary: 'Databases help organize large amounts of information so that it can be stored, updated, searched, and analyzed efficiently.'
  }
];

const quizItems = [
  {
    question: 'What does HTML do in a website?',
    answer: 'HTML provides the structure of the website, such as text, headings, images, links, and sections.'
  },
  {
    question: 'What is the main role of CSS?',
    answer: 'CSS controls presentation, including layout, colors, typography, spacing, and responsive design.'
  },
  {
    question: 'What is machine learning based on?',
    answer: 'Machine learning is based on learning patterns from data to make predictions or decisions.'
  }
];

const flashcards = [
  {
    front: 'What is AI?',
    back: 'AI is the simulation of human intelligence by machines and software systems.'
  },
  {
    front: 'What is photosynthesis?',
    back: 'It is the process by which plants make food using sunlight, water, and carbon dioxide.'
  },
  {
    front: 'What does JavaScript do?',
    back: 'JavaScript makes websites interactive through logic, events, and dynamic updates.'
  },
  {
    front: 'What is a database?',
    back: 'A database is a structured collection of information that can be stored and retrieved.'
  }
];

const subjectGrid = document.getElementById('subjectGrid');
const quizList = document.getElementById('quizList');
const flashcardGrid = document.getElementById('flashcardGrid');
const answerBox = document.getElementById('answerBox');
const questionInput = document.getElementById('questionInput');
const askButton = document.getElementById('askButton');
const clearButton = document.getElementById('clearButton');
const themeToggle = document.querySelector('[data-theme-toggle]');
const root = document.documentElement;

function renderSubjects() {
  subjectGrid.innerHTML = subjects.map(subject => `
    <article class="subject-card">
      <p class="eyebrow">Subject</p>
      <h3>${subject.title}</h3>
      <p class="subject-summary">${subject.summary}</p>
    </article>
  `).join('');
}

function renderQuiz() {
  quizList.innerHTML = quizItems.map((item, index) => `
    <article class="quiz-card">
      <p class="eyebrow">Question ${index + 1}</p>
      <h3>${item.question}</h3>
      <p class="quiz-answer">${item.answer}</p>
    </article>
  `).join('');
}

function renderFlashcards() {
  flashcardGrid.innerHTML = flashcards.map(card => `
    <article class="flashcard" tabindex="0" role="button" aria-label="Flashcard">
      <div class="flashcard-inner">
        <div class="flashcard-face flashcard-front">
          <p class="eyebrow">Front</p>
          <h3>${card.front}</h3>
        </div>
        <div class="flashcard-face flashcard-back">
          <p class="eyebrow">Back</p>
          <h3>${card.back}</h3>
        </div>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.flashcard').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.classList.toggle('is-flipped');
      }
    });
  });
}

function findAnswer(question) {
  const normalized = question.toLowerCase();
  const match = knowledgeBase.find(item => item.keywords.some(keyword => normalized.includes(keyword)));
  if (match) return match.answer;
  return 'I do not have this topic in my local data yet. You can add more questions and answers in script.js to expand the assistant.';
}

askButton.addEventListener('click', () => {
  const question = questionInput.value.trim();
  if (!question) {
    answerBox.textContent = 'Please type a question first.';
    return;
  }
  answerBox.textContent = findAnswer(question);
});

clearButton.addEventListener('click', () => {
  questionInput.value = '';
  answerBox.textContent = 'Your answer will appear here.';
  questionInput.focus();
});

let currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.setAttribute('data-theme', currentTheme);
themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
themeToggle.setAttribute('aria-label', `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`);

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', `Switch to ${currentTheme === 'dark' ? 'light' : 'dark'} mode`);
});

renderSubjects();
renderQuiz();
renderFlashcards();