// Configurações do jogo
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snakeSpeed = 150; // Velocidade em milissegundos (quanto menor, mais rápido)

// Elementos do jogo
let snake = [
    { x: 10, y: 10, color: '#FF0000' },
    { x: 9, y: 10, color: '#00FF00' },
    { x: 8, y: 10, color: '#0000FF' }
];
let food = {};
let dx = 1; // Direção no eixo x (1 = direita, -1 = esquerda)
let dy = 0; // Direção no eixo y (1 = baixo, -1 = cima)
let changingDirection = false;
let score = 0;

// Gera a comida em uma posição aleatória
function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount),
        color: getRandomColor()
    };
}

// Gera uma cor hexadecimal aleatória
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Inicia o jogo
generateFood();
main();

// Loop principal do jogo
function main() {
    setTimeout(() => {
        changingDirection = false;
        clearCanvas();
        drawFood();
        update();
        drawSnake();
        main();
    }, snakeSpeed);
}

// Limpa o canvas
function clearCanvas() {
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Desenha a comida
function drawFood() {
    ctx.fillStyle = food.color;
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

// Desenha a cobrinha
function drawSnake() {
    for (let i = 0; i < snake.length; i++) {
        const segment = snake[i];
        ctx.fillStyle = segment.color;
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    }
}

// Atualiza a posição da cobrinha
function update() {
    // Cria a nova cabeça
    const head = { x: snake[0].x + dx, y: snake[0].y + dy, color: getRandomColor() };

    // Adiciona a nova cabeça no início da cobrinha
    snake.unshift(head);

    // Verifica se a cobrinha comeu a comida
    if (head.x === food.x && head.y === food.y) {
        score++;
        // Não remove o último segmento, fazendo a cobrinha crescer
        // Gera nova comida com cor aleatória
        generateFood();
    } else {
        // Remove o último segmento para manter o tamanho
        snake.pop();
    }

    // Verifica colisão
    if (checkCollision()) {
        alert(`Fim de jogo! Pontuação: ${score}`);
        // Reinicia o jogo
        document.location.reload();
    }
}

// Verifica se houve colisão
function checkCollision() {
    const head = snake[0];

    // Colisão com as paredes
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        return true;
    }

    // Colisão com o próprio corpo (começando do segundo segmento)
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// Evento de teclado para mudar a direção
document.addEventListener('keydown', changeDirection);

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;

    const key = event.key;
    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (key === 'ArrowLeft' && !goingRight) {
        dx = -1;
        dy = 0;
    } else if (key === 'ArrowUp' && !goingDown) {
        dx = 0;
        dy = -1;
    } else if (key === 'ArrowRight' && !goingLeft) {
        dx = 1;
        dy = 0;
    } else if (key === 'ArrowDown' && !goingUp) {
        dx = 0;
        dy = 1;
    }
}