// Получаем все элементы с классом '.accordion-title'
const titles = document.querySelectorAll('.accordion-title');

// Добавляем каждому элементу обработчик события 'click'
titles.forEach(title => {
    title.addEventListener('click', () => {
        // Получаем ближайший элемент (раскрываемый блок)
        const content = title.nextElementSibling;

        // Меняем состояние блока: открытый -> закрытый / закрытый -> открытый
        if (content.style.maxHeight) {
            content.style.maxHeight = null; // Блок закрыт
        } else {
            content.style.maxHeight = `${content.scrollHeight}px`; // Блок открыт
        }
    });
});