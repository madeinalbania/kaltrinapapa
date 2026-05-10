const loader = document.getElementById('loader');
const topBtn = document.getElementById('topBtn');
const themeToggle = document.getElementById('themeToggle');
const soundToggle = document.getElementById('soundToggle');
const cursor = document.getElementById('cursor');
const sections = document.querySelectorAll('.reveal');
const countAttack = document.getElementById('countAttack');
const countHacks = document.getElementById('countHacks');
const countPhish = document.getElementById('countPhish');
const typingText = document.getElementById('typingText');
const passwordInput = document.getElementById('passwordInput');
const passwordMeter = document.getElementById('passwordMeter');
const meterText = document.getElementById('meterText');
const generateBtn = document.getElementById('generateBtn');
const modal = document.getElementById('modalWindow');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModal = document.getElementById('closeModal');
const tipSlider = document.getElementById('tipSlider');
const randomTip = document.getElementById('randomTip');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizScore = document.getElementById('quizScore');
const quizCurrent = document.getElementById('quizCurrent');
const quizProgress = document.getElementById('quizProgress');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const attackCards = document.querySelectorAll('.attack-card');

let soundEnabled = false;
let quizData = [
  {
    question: 'A është i sigurt ky fjalëkalim: 123456?',
    options: ['Po, është i lehtë për t’u mbajtur mend', 'Jo, është shumë i dobët', 'Po, sepse është i shkurtër', 'Jo, sepse nuk ka simbole'],
    answer: 1,
  },
  {
    question: 'Çfarë duhet të bëni me një email të dyshimtë?',
    options: ['Klikoni lidhjen për ta verifikuar', 'Fshini ose raportoni', 'Përhapeni te miqtë', 'Përdorni të dhënat për të hyrë'],
    answer: 1,
  },
  {
    question: 'Cila është një shenjë e phishing?',
    options: ['Mesazh i personalizuar dhe profesional', 'Lidhje e shkurtuar pa domë', 'Email nga një adresë e njohur', 'Teknikë parashkrim pa gabime'],
    answer: 1,
  },
  {
    question: 'Pse duhet të përdorni 2FA?',
    options: ['Për të shmangur kopjimin', 'Për të shtuar një hap sigurie', 'Për të kursyer fjalëkalime', 'Për të fshirë antivirusin'],
    answer: 1,
  },
  {
    question: 'A është mirë të ripërdorësh të njëjtin fjalëkalim?',
    options: ['Po, për të mos harruar', 'Jo, rrit rrezikun e hakerimit', 'Po, sepse është më i sigurt', 'Jo, vetëm për profilesh publike'],
    answer: 1,
  },
];
let currentQuiz = 0;
let score = 0;
let selectedOption = null;
const phrases = [
  'Kontrolloni lidhjet para se t’i klikoni.',
  'Fjalëkalimet e forta janë mbrojtja juaj e parë.',
  'Ruani privatësinë në rrjetet sociale.',
  'Aktivizoni 2FA për llogaritë tuaja.',
  'Mos hapni bashkëngjitjet e panjohura.'
];
const modalData = {
  'modal-malware': {
    title: 'Malware',
    text: 'Softuer dëmshëm që shkatërron ose monitoron pajisjen tuaj për të marrë kontroll të paautorizuar.',
  },
  'modal-virus': {
    title: 'Viruse',
    text: 'Program që riprodhohet brenda sistemit dhe mund të dëmtojë ose përdredhë të dhënat tuaja.',
  },
  'modal-phishing': {
    title: 'Phishing',
    text: 'Mesazh mashtrues që duket i besueshëm, por synon të vjedhë informacionin tuaj personal.',
  },
  'modal-ransomware': {
    title: 'Ransomware',
    text: 'Kriminelët bllokojnë të dhënat tuaja dhe kërkojnë pagesë për t’ju dhënë aksesin përsëri.',
  },
  'modal-password': {
    title: 'Sulmet me fjalëkalime',
    text: 'Hakerët provojnë kombinime të shumta për të thyer fjalëkalimet dhe hyrë në llogaritë tuaja.',
  },
  'modal-social': {
    title: 'Inxhinieri shoqërore',
    text: 'Manipulim psikologjik për të marrë informacion ose akses pa përdorur teknika teknike.',
  },
  'modal-account': {
    title: 'Hakuar llogari',
    text: 'Hyn në llogaritë tuaja për të përdorur të dhënat ose për të sulmuar të tjerët nga emri juaj.',
  },
  'modal-spyware': {
    title: 'Spyware',
    text: 'Program që vëzhgon aktivitetet tuaja dhe transmeton informacion pa dijeninë tuaj.',
  },
};
function animateValue(element, start, end, duration) {
  let startTime = null;
  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    element.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}
function updateCounts() {
  animateValue(countAttack, 0, 2674, 2200);
  animateValue(countHacks, 0, 72, 2200);
  animateValue(countPhish, 0, 14482, 2200);
}
function handleScroll() {
  const trigger = window.innerHeight * 0.85;
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top < trigger) section.classList.add('active');
  });
  if (window.scrollY > 360) topBtn.classList.add('show');
  else topBtn.classList.remove('show');
}
function updateTyping() {
  let index = 0;
  let char = 0;
  let current = '';
  let isDeleting = false;
  const speed = 100;
  const type = () => {
    const phrase = phrases[index];
    current = isDeleting ? phrase.substring(0, char--) : phrase.substring(0, char++);
    typingText.textContent = current;
    if (!isDeleting && char === phrase.length + 1) {
      isDeleting = true;
      setTimeout(type, 1400);
      return;
    }
    if (isDeleting && char === -1) {
      isDeleting = false;
      index = (index + 1) % phrases.length;
      setTimeout(type, 500);
      return;
    }
    setTimeout(type, speed);
  };
  type();
}
function setTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('siteTheme', theme);
}
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  setTheme(isDark ? 'dark' : 'light');
}
function setSound(enabled) {
  soundEnabled = enabled;
  soundToggle.textContent = enabled ? '🔊' : '🔈';
}
function updatePasswordMeter(value) {
  const score = calculatePasswordStrength(value);
  const width = Math.min(score, 100);
  passwordMeter.innerHTML = `<div class="meter-fill" style="width:${width}%;background:${score > 70 ? '#2ef7c5' : score > 40 ? '#4fd1ff' : '#ff5c7a'};
    height:100%;border-radius:999px;"></div>`;
  let text = 'Forca e fjalëkalimit: Dobët';
  if (score > 70) text = 'Forca e fjalëkalimit: Shumë e fortë';
  else if (score > 40) text = 'Forca e fjalëkalimit: Mesatare';
  meterText.textContent = text;
}
function calculatePasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength += 30;
  if (password.match(/[A-Z]/)) strength += 20;
  if (password.match(/[a-z]/)) strength += 20;
  if (password.match(/[0-9]/)) strength += 15;
  if (password.match(/[^A-Za-z0-9]/)) strength += 15;
  return Math.min(strength, 100);
}
function generatePassword() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?';
  let pass = '';
  for (let i = 0; i < 14; i += 1) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  passwordInput.value = pass;
  updatePasswordMeter(pass);
}
function openModal(id) {
  const data = modalData[id];
  if (!data) return;
  modalTitle.textContent = data.title;
  modalText.textContent = data.text;
  modal.classList.add('show');
}
function closeModalWindow() {
  modal.classList.remove('show');
}
function randomTipCard() {
  const cards = Array.from(tipSlider.querySelectorAll('.tip-card'));
  const index = Math.floor(Math.random() * cards.length);
  cards.forEach((card, idx) => card.classList.toggle('active', idx === index));
}
function loadQuiz() {
  const item = quizData[currentQuiz];
  quizQuestion.textContent = item.question;
  quizCurrent.textContent = currentQuiz + 1;
  quizProgress.style.width = `${((currentQuiz) / quizData.length) * 100}%`;
  quizOptions.innerHTML = '';
  item.options.forEach((option, idx) => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.textContent = option;
    button.addEventListener('click', () => selectOption(button, idx));
    quizOptions.appendChild(button);
  });
}
function selectOption(button, idx) {
  document.querySelectorAll('.quiz-option').forEach((opt) => opt.classList.remove('selected'));
  button.classList.add('selected');
  selectedOption = idx;
}
function nextQuestion() {
  if (selectedOption === null) return;
  const correct = quizData[currentQuiz].answer;
  if (selectedOption === correct) score += 10;
  quizScore.textContent = score;
  currentQuiz += 1;
  selectedOption = null;
  if (currentQuiz >= quizData.length) {
    showQuizResult();
    return;
  }
  loadQuiz();
}
function showQuizResult() {
  quizQuestion.textContent = `Rezultati përfundimtar: ${score} / ${quizData.length * 10}`;
  quizOptions.innerHTML = '';
  quizProgress.style.width = '100%';
  nextBtn.disabled = true;
}
function restartQuiz() {
  currentQuiz = 0;
  score = 0;
  quizScore.textContent = score;
  nextBtn.disabled = false;
  loadQuiz();
}
function initCursor() {
  document.addEventListener('mousemove', (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });
  document.querySelectorAll('button, .btn, .link-btn, nav a').forEach((elem) => {
    elem.addEventListener('mouseenter', () => {
      cursor.style.width = '28px';
      cursor.style.height = '28px';
    });
    elem.addEventListener('mouseleave', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
    });
  });
}
function initModalLinks() {
  attackCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.modal));
  });
  closeModal.addEventListener('click', closeModalWindow);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModalWindow();
  });
}
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('fade-out'), 700);
  setTimeout(() => loader.style.display = 'none', 1200);
  const savedTheme = localStorage.getItem('siteTheme') || 'light';
  setTheme(savedTheme);
  updateCounts();
  updateTyping();
  initCursor();
  initModalLinks();
  loadQuiz();
  randomTipCard();
  handleScroll();
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', handleScroll);
themeToggle.addEventListener('click', toggleTheme);
soundToggle.addEventListener('click', () => setSound(!soundEnabled));
passwordInput.addEventListener('input', (event) => updatePasswordMeter(event.target.value));
generateBtn.addEventListener('click', generatePassword);
randomTip.addEventListener('click', randomTipCard);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
