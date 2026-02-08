const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let playerX = 50, playerY = 350, playerSpeed = 3;
let brainX = 500, brainY = 350;
let score = 0;
let obstacleX = 300, obstacleY = 350; // Добавляем препятствие

function keytouch() {
document.addEventListener('keydown'), event => {
    const keysMap = {37: 'left', 38: 'up', 39: 'right', 40: 'down'};
    if(keysMap[event.keyCode]){
        console.log(`Нажата клавиша ${keysMap[event.keyCode]}. Отлично!`)};
      //Управление

    }

     }

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); //Очистка
    ctx.fillStyle = 'blue'; ctx.fillRect(playerX, playerY, 20, 20);  //Игрок
    ctx.fillStyle = 'green'; ctx.fillRect(brainX, brainY, 30, 30);  //Мозг
    ctx.fillStyle = 'red'; ctx.fillRect(obstacleX, obstacleY, 40, 20); //Препятствие
    document.getElementById('score').innerText = 'Score: ' + score; //Счет
}

function handleKeyDown(event) {
    // Логика движения игрока (влево, вправо, вверх, вниз)
}

function update() {
    //Логика
    draw();        //Отрисовка
    
    requestAnimationFrame(update);  //Следующий кадр

}

update();




