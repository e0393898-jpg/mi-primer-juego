
const player = document.getElementById("player");
const target = document.getElementById("target");
const scoreText = document.getElementById("score");


let x = 180;
let y = 180;
let score = 0;


document.addEventListener("keydown", function(e) {

    if (e.key === "ArrowUp") {
        y = y - 10;
    }

    if (e.key === "ArrowDown") {
        y = y + 10;
    }

    if (e.key === "ArrowLeft") {
        x = x - 10;
    }

    if (e.key === "ArrowRight") {
        x = x + 10;
    }


    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x > 360) x = 360;
    if (y > 360) y = 360;


    player.style.left = x + "px";
    player.style.top = y + "px";


    checkCollision();
});

function checkCollision() {
    if (
        x < target.offsetLeft + 30 &&
        x + 40 > target.offsetLeft &&
        y < target.offsetTop + 30 &&
        y + 40 > target.offsetTop
    ) {
        score++;
        scoreText.textContent = score;
        moveTarget();
    }
}


function moveTarget() {
    target.style.left = Math.random() * 370 + "px";
    target.style.top = Math.random() * 370 + "px";
}
