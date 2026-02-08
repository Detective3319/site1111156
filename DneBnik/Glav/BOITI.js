document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'Марина' && password === '12345') {
        document.getElementById('message').innerText = 'Успешный вход!';
        // Замените URL на тот, на который хотите перенаправить  
        setTimeout(() => {
            window.location.href = '/C:/Users/user/Documents/(4)/Самойлов/site11111/DneBnik/DNEB.html'; // Ваш URL  
        }, 1000); // Задержка в 1 секунду перед перенаправлением
    } else {
        document.getElementById('message').innerText = 'Неверное имя пользователя или пароль.';
    }
});