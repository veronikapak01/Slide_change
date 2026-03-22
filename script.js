// ===== ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ DOM =====
// Получаем все слайды
const slides = document.querySelectorAll('.slide');

// Кнопка навигации влево
const leftBtn = document.getElementById('left');

// Кнопка навигации вправо
const rightBtn = document.getElementById('right');

// Индекс текущего активного слайда
let activeSlide = 0;

// ===== ФУНКЦИЯ ДЛЯ УСТАНОВКИ АКТИВНОГО СЛАЙДА =====
function setActiveSlide() {
    // Удаляем класс active у всех слайдов
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }

    // Добавляем класс active текущему слайду
    slides[activeSlide].classList.add('active');
}

// ===== ОБРАБОТЧИК КНОПКИ ВПРАВО =====
rightBtn.addEventListener('click', () => {
    // Увеличиваем индекс активного слайда
    activeSlide++;

    // Если дошли до конца, возвращаемся к первому
    if (activeSlide >= slides.length) {
        activeSlide = 0;
    }

    setActiveSlide();
});

// ===== ОБРАБОТЧИК КНОПКИ ВЛЕВО =====
leftBtn.addEventListener('click', () => {
    // Уменьшаем индекс активного слайда
    activeSlide--;

    // Если ушли в начало, переходим к последнему
    if (activeSlide < 0) {
        activeSlide = slides.length - 1;
    }

    setActiveSlide();
});

// ===== НАВИГАЦИЯ С КЛАВИАТУРЫ =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        leftBtn.click();
    } else if (e.key === 'ArrowRight') {
        rightBtn.click();
    }
});