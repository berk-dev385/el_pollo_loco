const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const pepe = new Image();

pepe.onload = function () {
    ctx.drawImage(pepe, 50, 150, 150, 280);
};

pepe.src = "assets/img/2_character_pepe/1_idle/idle/I-1.png";
