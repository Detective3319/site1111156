// script.js
document.getElementById('save-button').addEventListener('click', function() {
    let homeworkNotify = document.getElementById('homework-notify').checked;
    let gradesNotify = document.getElementById('grades-notify').checked;
    let theme = document.getElementById('theme-select').value;

    //Здесь можно добавить код для сохранения этих значений, например, в local storage или отправки на сервер
    console.log("Уведомления о домашнем задании: " + homeworkNotify);
    console.log("Уведомления об оценках: " + gradesNotify);
    console.log("Выбранная тема: " + theme);
    alert('Настройки сохранены (проверьте консоль)');
});
/*---------------------------------------------------------------------------------*/
// JavaScript для обновления изображений на странице после загрузки нового

// 1. Добавляем класс " синхронный". ко всем изображениям, которые хотим обновлять.
// <img src="картинка1.jpg" class="sync-image"> будет обновлена.
// <img src="картинка2.jpg"> не будет тронута.

// 2. Получаем ссылку на элемент input type="file",
// например, <input type="file" id="imageLoader">
const imageLoader = document.getElementById('imageLoader');

//3. Добавляем обработчик события 'change' к imageLoader.
// Событие возникает, когда выбран новый файл.
imageLoader.addEventListener('change', handleImageUpload);
       
//4. Функция для обработки загруженного изображения         
function handleImageUpload(event) {
  const file = event.target.files[0]; // Получаем выбранный файл

  if (file) {
    const imageUrl = URL.createObjectURL(file); // Создаем URL для файла

    // Находим все элементы с классом "sync-image"
    const syncImages = document.querySelectorAll('.sync-image');

    // Обновляем атрибут src для каждого изображения
    syncImages.forEach(img => {
      img.src = imageUrl;
    });
  }
}

/*---------------------------------------------------------------------------------------*/

 function changeLanguage(lang) {
  document.documentElement.lang = lang; // Устанавливаем атрибут lang для документа
  translatePage(lang);
 }

 function translatePage(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(element => {
  const key = element.getAttribute('data-i18n');
  element.textContent = translations[lang][key];
  });
 }

 // При загрузке страницы устанавливаем язык (можно из куки)
 document.addEventListener('DOMContentLoaded', () => {
  const defaultLanguage = 'ru';
  changeLanguage(defaultLanguage);
 });




  // translations.js
 const translations = {
  'ru': {
  'title': 'Заголовок',
  'content': 'Содержимое страницы.'
  },
  'en': {
  'title': 'Title',
  'content': 'Page content.'
  }
 };

