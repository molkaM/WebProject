const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const toggleIcon = toggleBtn.querySelector('i');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');

    
    if(sidebar.classList.contains('active')){
        toggleIcon.classList.remove('fa-bars');
        toggleIcon.classList.add('fa-xmark');
    } else {
        toggleIcon.classList.remove('fa-xmark');
        toggleIcon.classList.add('fa-bars');
    }
});


const slides = document.querySelectorAll('.gallery-slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

const timelineItems = document.querySelectorAll('.timeline-item');

function handleScroll() {
    const triggerBottom = window.innerHeight * 0.9;
    timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if(itemTop < triggerBottom) {
            item.classList.add('in-view');
        }
    });
}

window.addEventListener('scroll', handleScroll);
handleScroll(); 

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}


setInterval(nextSlide, 3000);


const correctAnswers = {
    q1: 'b',
    q2: 'b',
    q3: 'a',
    q4: 'b',
    q5: 'a',
    q6: 'a',
    q7: 'b',
    q8: 'a',
    q9: 'a',
    q10: 'a'
};

function checkQuiz() {
    const form = document.getElementById('quizForm');
    let score = 0;
    let resultHTML = '<h3>Résultats :</h3><ul>';
    
    for (let q in correctAnswers) {
        const selected = form[q].value;
        if(selected === correctAnswers[q]){
            score++;
            resultHTML += `<li><span class="correct-answer">Question ${q.slice(1)}: Correct ✅</span></li>`;
        } else {
            resultHTML += `<li><span class="correct-answer">Question ${q.slice(1)}: Incorrect ❌ (Réponse correcte: ${correctAnswers[q]})</span></li>`;
        }
    }
    
    resultHTML += `</ul><h4>Score final: ${score} / ${Object.keys(correctAnswers).length}</h4>`;
    resultHTML += `<button class="close-btn" onclick="closeResult()">Fermer</button>`;

    const overlay = document.getElementById('resultOverlay');
    const resultBox = document.getElementById('resultBox');
    resultBox.innerHTML = resultHTML;
    overlay.style.display = 'block';

    
    overlay.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeResult() {
    const overlay = document.getElementById('resultOverlay');
    overlay.style.display = 'none';
}
