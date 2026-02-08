/* Функция для создания динамического фона с градиентом.
   Изменяет цвет фона body с течением времени.
*/
function createDynamicBackground() {
  // Массив цветов для градиента.  Можете заменить на любые другие цвета.
  const colors = ['#ffd993ff', '#f8c361ff', '#fcb636ff', '#fca90fff'];
  // Скорость изменения цвета (в миллисекундах).  Чем меньше число, тем быстрее.
  const speed = 5000;

  let currentColorIndex = 0;

  // Функция для изменения фона.
  function changeBackground() {
    document.body.style.transition = `background-color ${speed / 1000}s ease-in-out`; // Добавляем плавный переход
    document.body.style.backgroundColor = colors[currentColorIndex];
    currentColorIndex = (currentColorIndex + 1) % colors.length; // Переключаемся к следующему цвету, циклически
  }

  // Запускаем функцию изменения фона с заданным интервалом.
  setInterval(changeBackground, speed);
}

// Запускаем создание динамического фона при загрузке страницы.
window.onload = createDynamicBackground;

/* Дополнительные способы создания более сложных фонов (которые можно добавить в эту функцию):
   1. Использование canvas для рисования фигур или анимаций.
   2. Добавление параллакс-эффекта при прокрутке страницы.
   3. Использование SVG для создания векторных фонов.
*/
