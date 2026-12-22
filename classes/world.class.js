/** Manages the scene objects and the canvas rendering loop. */
class World {

    character = new Character();
    chicken = new Chicken();
    cloud = new Cloud();

    /** @type {BackgroundObject[]} */
    backgroundObjects = [
        new BackgroundObject("assets/img/5_background/layers/air.png", 0),
        new BackgroundObject("assets/img/5_background/layers/3_third_layer/1.png", 0),
        new BackgroundObject("assets/img/5_background/layers/2_second_layer/1.png", 0),
        new BackgroundObject("assets/img/5_background/layers/1_first_layer/1.png", 0)
    ];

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
        this.addSecondBackground();
    }

    /**
     * Adds the second background section after the first one.
     * @returns {void}
     */
    addSecondBackground() {
        const firstBackground = this.backgroundObjects[0];
        const nextX = firstBackground.x + firstBackground.width;

        this.backgroundObjects.push(
            new BackgroundObject("assets/img/5_background/layers/air.png", nextX),
            new BackgroundObject("assets/img/5_background/layers/3_third_layer/2.png", nextX),
            new BackgroundObject("assets/img/5_background/layers/2_second_layer/2.png", nextX),
            new BackgroundObject("assets/img/5_background/layers/1_first_layer/2.png", nextX)
        );
    }

    /**
     * Clears the canvas and draws the scene from back to front.
     * @returns {void}
     */
    draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        this.backgroundObjects.forEach((background, index) => {
            this.drawObject(background);

            if (index === 0) {
                this.drawObject(this.cloud);
            }
        });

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
