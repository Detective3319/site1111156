document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Здесь должна быть логика для проверки пользователя  
    // Для примера просто выводим имя в консоль  
    console.log(`Логин: ${username}, Пароль: ${password}`);

    // Очистка формы  
    this.reset();
});