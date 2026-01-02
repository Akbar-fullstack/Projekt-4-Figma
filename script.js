// Обработка клика на кнопки "Оставить заявку" и "Написать нам"
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('заявка') || this.textContent.includes('нам')) {
                e.preventDefault();
                openContactForm();
            }
        });
    });

    const showCostBtn = document.getElementById('show-cost-btn');
    if (showCostBtn) {
        showCostBtn.addEventListener('click', function () {
            const cost = '15.000 $ ';
            const out = document.getElementById('cost-output');
            if (out) {
                out.textContent = `Стоимость: ${cost}`;
            } else {
                alert(`Стоимость: ${cost}`);
            }
        });
    }
});

// Открытие формы контакта (модальное окно)
function openContactForm() {
    alert('Спасибо за интерес! Напишите нам:\n\n📞 8 800 505 72 32\n✉️ info@kd-grupp.com\n\nОтвечаем в течение 15 минут');
}

// Обработка навигации меню
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Инициализация AOS уже в HTML файле


