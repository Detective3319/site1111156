// Добавьте интерактивность
const buttons = document.querySelectorAll('.game button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    alert('Игра запущена!'); // Заглушка для запуска игры.
  });
});
