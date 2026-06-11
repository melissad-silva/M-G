// Carrossel simples
const slides = [
  'assets/images/slide1.jpg',
  'assets/images/slide2.jpg',
  'assets/images/slide3.jpg',
  'assets/images/slide4.jpg',
  'assets/images/slide5.jpg',
  'assets/images/slide6.jpg',
  'assets/images/slide7.jpg',
  'assets/images/slide8.jpg',
];
let idx = 0;
const slideImg = document.getElementById('slide-img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
function showSlide(i){
  if(!slideImg) return;
  idx = (i + slides.length) % slides.length;
  slideImg.src = slides[idx];
}
if(prevBtn && nextBtn){
  prevBtn.addEventListener('click',()=>showSlide(idx-1));
  nextBtn.addEventListener('click',()=>showSlide(idx+1));
}
if(slideImg) showSlide(0);

// Contador de dias desde o início do relacionamento
const relationshipStart = new Date('2024-07-27T00:00:00');
const daysCounter = document.getElementById('days-counter');
const counterHours = document.getElementById('counter-hours');
const counterMinutes = document.getElementById('counter-minutes');
const counterSeconds = document.getElementById('counter-seconds');

function formatNumber(value) {
  return String(value).padStart(2, '0');
}

function getCalendarDifference(startDate, endDate) {
  let years = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() - startDate.getMonth();
  let days = endDate.getDate() - startDate.getDate();

  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

function updateDaysCounter(){
  if(!daysCounter) return;
  const now = new Date();
  const currentTime = now.getTime();
  const startTime = relationshipStart.getTime();

  if (currentTime < startTime) {
    daysCounter.textContent = '0 anos 0 meses 0 dias';
    if (counterHours) counterHours.textContent = '00';
    if (counterMinutes) counterMinutes.textContent = '00';
    if (counterSeconds) counterSeconds.textContent = '00';
    return;
  }

  const calendar = getCalendarDifference(relationshipStart, now);
  const elapsedMs = currentTime - startTime;
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysCounter.textContent = `${calendar.years} anos ${calendar.months} meses ${calendar.days} dias`;
  if (counterHours) counterHours.textContent = formatNumber(hours);
  if (counterMinutes) counterMinutes.textContent = formatNumber(minutes);
  if (counterSeconds) counterSeconds.textContent = formatNumber(seconds);
}
updateDaysCounter();
setInterval(updateDaysCounter, 1000);

// Quiz romântico
const quizData = [
  {q:'Qual é o nosso lugar especial?', a:['Praia','Cinema','Café','Parque'], correct:0},
  {q:'Qual é nossa bebida favorita?', a:['Coca-Cola','Chá','Suco','Cafézinho'], correct:3},
  {q:'Qual é a nossa série favorita?', a:['Friends','Animações','The Office','Stranger Things'], correct:1},
  {q:'O que eu mais amo em você?', a:['Seu sorriso','Seu abraço','Sua voz','Tudo em você'], correct:3},
];
function renderQuiz(){
  const container = document.getElementById('quiz-container');
  if(!container) return;
  container.innerHTML='';
  quizData.forEach((item, i)=>{
    const div = document.createElement('div');
    const q = document.createElement('p'); q.textContent = item.q;
    div.appendChild(q);
    item.a.forEach((opt,j)=>{
      const b = document.createElement('button');
      b.textContent = opt;
      b.addEventListener('click',()=>handleAnswer(i,j));
      div.appendChild(b);
    });
    container.appendChild(div);
  });
}
function handleAnswer(qIdx,choice){
  const res = document.getElementById('quiz-result');
  if(!res) return;
  if(quizData[qIdx].correct === choice){
    res.textContent = 'ACERTOOOUUU! ❤️';
  } else {
    res.textContent = 'Quase — tenta de novo mozão 😘';
  }
}
renderQuiz();

/*function mountQuizFloat(){
  if (document.querySelector('.quiz-float')) return;
  const quizFloat = document.createElement('aside');
  quizFloat.className = 'quiz-float';
  quizFloat.innerHTML = `
    <h3>Um Quiz para Ti!</h3>
    <p>Perguntas do nosso amor para brincar!</p>
    <a href="quiz.html">Abrir quiz</a>
  `;
  document.body.appendChild(quizFloat);
}
mountQuizFloat();*/

const musicBtn = document.getElementById('toggleMusic');
const music = document.getElementById('bg-music');

if (musicBtn && music) {
  musicBtn.addEventListener('click', () => {
    if (music.paused) {
      music.play();
      musicBtn.textContent = '⏸ Pausar música';
    } else {
      music.pause();
      musicBtn.textContent = '🎵 Nossa Música';
    }
  });
}


// Corações suaves ao fundo para reforçar o clima romântico
function mountHeartLayer(){
  if (document.querySelector('.heart-layer')) return document.querySelector('.heart-layer');
  const layer = document.createElement('div');
  layer.className = 'heart-layer';
  document.body.appendChild(layer);
  return layer;
}

function spawnHeart(){
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = Math.random() > 0.5 ? '♡' : '♥';
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${10 + Math.random() * 16}px`;
  heart.style.color = Math.random() > 0.5 ? '#ff7ad9' : '#d07bff';
  heart.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
  heart.style.animationDuration = `${4.5 + Math.random() * 4.5}s`;
  mountHeartLayer().appendChild(heart);
  setTimeout(()=>heart.remove(), 10000);
}
for (let index = 0; index < 4; index += 1) {
  setTimeout(spawnHeart, index * 180);
}
setInterval(spawnHeart, 420);
