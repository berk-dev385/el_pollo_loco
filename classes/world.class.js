class World {

    character = new Character();
    ctx;

    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
    }

    draw() {
        this.ctx.drawImage(
            this.character.image,
            this.character.x,
            this.character.y,
            this.character.width,
            this.character.height
        );

    }

}

