/** Manages the scene objects and the canvas rendering loop. */
class World {

    character = new Character();
    level = createLevel1();

    /** @type {CanvasRenderingContext2D | null} */
    ctx;

    /**
     * ID of the most recently requested frame.
     * @type {number | null}
     */
    frameId = null;

    /**
     * Gets the 2D drawing context for the scene.
     * @param {HTMLCanvasElement} canvas - Canvas that displays the game.
     */
    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
    }

    /**
     * Clears the canvas and draws the scene from back to front.
     * @returns {void}
     */
    draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        this.level.backgroundObjects.forEach((background, index) => {
            this.drawObject(background);

            if (index === 0) {
                this.level.clouds.forEach((cloud) => this.drawObject(cloud));
            }
        });

        this.drawObject(this.character);
        this.level.enemies.forEach((enemy) => this.drawObject(enemy));
    }

    /**
     * Draws a loaded image at the object's position and size.
     * @param {MovableObject} object - Scene object to draw.
     * @returns {void}
     */
    drawObject(object) {
        this.ctx.drawImage(
            object.image,
            object.x,
            object.y,
            object.width,
            object.height
        );
    }

    /**
     * Requests a frame that redraws the scene and schedules the next frame.
     * @returns {void}
     */
    startLoop() {
        this.frameId = requestAnimationFrame(() => {
            this.level.clouds.forEach((cloud) => cloud.moveLeft());
            this.draw();
            this.startLoop();
        });
    }

    /**
     * Cancels the most recently requested frame and clears its ID.
     * @returns {void}
     */
    stopLoop() {
        cancelAnimationFrame(this.frameId);
        this.frameId = null;
        this.character.stopAnimation();
    }
}