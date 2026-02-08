function validateInput(event) {
            const validChars = ['2', '3', '4', '5', ];
            const inputChar = event.key;

            // Проверяем, является ли нажатая клавиша допустимой  
            if (!validChars.includes(inputChar) && event.key !== 'Backspace') {
                event.preventDefault(); // Отменяем ввод, если символ недопустим  
            }}

            // Получаем все поля ввода
const inputs = document.querySelectorAll('#gradeTable input');

inputs.forEach(input => {
  input.addEventListener('change', function() {
    const student = this.dataset.student; // Получаем имя ученика
    const subject = this.dataset.subject; // Получаем название предмета
    const grade = this.value; // Получаем оценку

    // Здесь можно добавить логику сохранения оценки, например, отправка на сервер.
    console.log(`Оценка для ${student} по ${subject}: ${grade}`);
  });
});


//----------------------------------------
 let inputValues = [];

        function validateInput(event) {
            const validChars = ['2', '3', '4', '5', ];
            const inputChar = event.key;

            if (validChars.includes(inputChar)) {
                inputValues.push(inputChar); // Сохраняем введённый символ  
                updateDisplay(); // Обновляем отображение  
            } else if (event.key === 'Backspace') {
                inputValues.pop(); // Удаляем последний введённый символ  
                updateDisplay(); // Обновляем отображение  
            } else {
                event.preventDefault(); // Отменяем ввод, если символ недопустим  
            }
        }

        function updateDisplay() {
            document.getElementById('display').value = inputValues.join(''); // Обновляем текстовое поле  
        }
        