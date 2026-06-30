const gameBoard = document.getElementById('gameBoard');
const context = gameBoard.getContext('2d');
const scoreText = document.getElementById('scoreVal');

const WIDTH = gameBoard.width;
const HEIGHT = gameBoard.height;
const UNIT = 25;

let foodx;
let foody;
let xvel = 25;
let yvel = 0;
let score = 0;
let active=true;
let started = false;
let paused = false;

let snake = [
    {x:UNIT*3,y:0},
    {x:UNIT*2,y:0},
    {x:UNIT,y:0},
    {x:0,y:0}
];
window.addEventListener('keydown',keyPress)
startGame();

function startGame(){
    context.fillStyle = '#212121';
    context.fillRect(0,0,WIDTH,HEIGHT);
    CreateFood();
    displayFood();
    drawSnake();
    
}

function clearBoard(){
    context.fillStyle = '#212121';
    context.fillRect(0,0,WIDTH,HEIGHT);
}

function CreateFood(){
    foodx = Math.floor(Math.random()*WIDTH/UNIT)*UNIT;
    foody = Math.floor(Math.random()*HEIGHT/UNIT)*UNIT;
}

function displayFood(){
    context.fillStyle = 'red';
    context.fillRect(foodx,foody,UNIT,UNIT)
}

function drawSnake(){
    context.fillStyle = 'aqua';
    context.strokeStyle = '#212121';
    snake.forEach((snakePart) => {
        context.fillRect(snakePart.x,snakePart.y,UNIT,UNIT)
         context.strokeRect(snakePart.x,snakePart.y,UNIT,UNIT)
    })
}

function moveSnake(){
    const head = {x:snake[0].x+xvel,
                    y:snake[0].y+yvel}
    snake.unshift(head)
    if(snake[0].x==foodx && snake[0].y==foody){
        score +=1;
        scoreText.textContent = score;
        CreateFood();
    }
    else
        snake.pop();
}

function nextTick(){
    if(active && !paused){
        setTimeout(()=>{
            clearBoard();
            displayFood();
            moveSnake();
            drawSnake();
            checkGameOver();
            nextTick();
        },200)
    }
    else if (!active){
        clearBoard();
        context.font ="bold 50px serif";
        context.fillStyle ="white";
        context.textAlign ="center";
        context.fillText("Game Over!!",WIDTH/2,HEIGHT/2);
    }
}

function drawPaused(){
    context.front ="bold 50px serif";
    context.fillStyle ="white";
    context.textAlign ="center";
    context.fillText("Game Over!!",WIDTH/2,HEIGHT/2);
}
function keyPress(event){
    if (event.keyCode==32){
        if (started && active){
            paused = !paused;
            if (paused){
                drawPaused();
            }
            else{
                nextTick();
            }
        }
        return;
    }
    if(!started){
        started =true;
        nextTick();
    }
    if (paused) return;
    const LEFT = 37
    const UP = 38
    const RIGHT = 39
    const DOWN = 40

    switch(true){
        case(event.keyCode==LEFT && xvel!=UNIT):
            xvel=-UNIT;
            yvel = 0;
            break;
        case(event.keyCode==RIGHT && xvel!=-UNIT):
            xvel=UNIT;
            yvel = 0;
            break;
        case(event.keyCode==UP && yvel!=UNIT):
            xvel=0;
            yvel=-UNIT;
            break;
        case(event.keyCode==DOWN && yvel!=-UNIT):
            xvel=0;
            yvel =UNIT;
            break;
    }
}

function checkGameOver(){
    switch(true){
        case(snake[0].x<0):
        case(snake[0].x>=WIDTH):
        case(snake[0].y<0):
        case(snake[0].y>=HEIGHT):
        case(snake.slice(1).some(part => part.x===snake[0].x && part.y===snake[0].y)):
            active=false;
            break;
    }
}