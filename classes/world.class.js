/** Manages the scene objects and the canvas rendering loop. */
class World {

    character = new Character();
    chicken = new Chicken();
    cloud = new Cloud();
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
        this.drawObject(this.cloud);
        this.drawObject(this.character);
        this.drawObject(this.chicken);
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
     * Each call from outside the loop starts a separate loop.
     * @returns {void}
     */
    startLoop() {
        this.frameId = requestAnimationFrame(() => {
            this.draw();
            this.startLoop();
        })
    }

    /**
     * Cancels the most recently requested frame and clears its ID.
     * @returns {void}
     */
    stopLoop() {
        cancelAnimationFrame(this.frameId);
        this.frameId = null;
    }
}
