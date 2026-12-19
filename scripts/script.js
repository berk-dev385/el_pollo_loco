const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const pepe = new Character();

pepe.image.onload = function () {
    ctx.drawImage(pepe.image, pepe.x, pepe.y, pepe.width, pepe.height);
};
