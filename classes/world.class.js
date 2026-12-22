class World {

    character = new Character();
    ctx;
    frameId = null;

    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
    }

    draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.drawImage(
            this.character.image,
            this.character.x,
            this.character.y,
            this.character.width,
            this.character.height
        );

    }

    startLoop() {
        this.frameId = requestAnimationFrame(() => {
            this.draw();
            this.startLoop();
        })
    }

    stopLoop() {
        cancelAnimationFrame(this.frameId);
        this.frameId = null;
    }
}
