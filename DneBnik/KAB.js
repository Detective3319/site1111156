   function saveChanges() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        // Здесь можно добавить код для сохранения данных на сервере
        
        document.getElementById('message').innerText = 'Изменения сохранены!';
    }

   const uploadButton = document.getElementById('uploadButton');
    const fileInput = document.getElementById('fileInput');
    const izo = document.getElementById('izo1');

    uploadButton.addEventListener('click', function() {
      fileInput.click(); // Клик по скрытому input
    });

    fileInput.addEventListener('change', function() {
      const file = this.files[0]; // Получаем выбранный файл

      if (file) {
        const reader = new FileReader(); // FileReader для чтения файла

        reader.addEventListener("load", function() {
          izo.src = reader.result; // Заменяем src исходного изображения на загруженное
          localStorage.setItem("izo11", izo.src);
        }, false);

        reader.readAsDataURL(file); // Читаем файл как Data URL
      }
    });
    
    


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