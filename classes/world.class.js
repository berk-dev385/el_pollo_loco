class World {

    character = new Character();
    chicken = new Chicken();
    cloud = new Cloud();
    ctx;
    frameId = null;

    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
    }

    draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.drawObject(this.cloud);
        this.drawObject(this.character);
        this.drawObject(this.chicken);
    }

    drawObject(object) {
        this.ctx.drawImage(
            object.image,
            object.x,
            object.y,
            object.width,
            object.height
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
