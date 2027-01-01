/** Manages the scene objects and the canvas rendering loop. */
class World {

    character = new Character();
    level = createLevel1();
    keyboard = new Keyboard();
    statusBar = new StatusBar();

    /**
     * Horizontal camera offset.
     * @type {number}
     */
    cameraX = 0;

    /**
     * Horizontal distance between the character and the canvas edge while scrolling.
     * @type {number}
     */
    cameraOffsetX = 100;

    /** @type {CanvasRenderingContext2D | null} */
    ctx;

    /**
     * ID of the most recently requested frame.
     * @type {number | null}
     */
    frameId = null;

    /** @type {number | null} */
    enemyAnimationIntervalId = null;

    /**
     * Gets the 2D drawing context for the scene.
     * @param {HTMLCanvasElement} canvas - Canvas that displays the game.
     */
    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
    }

    /**
     * Clears the canvas and applies the camera offset.
     * @returns {void}
     */
    draw() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.save();
        this.ctx.translate(this.cameraX, 0);
        this.drawScene();
        this.ctx.restore();
        this.drawObject(this.statusBar);
    }

    /**
     * Draws all scene objects from back to front.
     * @returns {void}
     */
    drawScene() {
        this.level.backgroundObjects.forEach((background, index) => {
            this.drawObject(background);

            if (index === 0) {
                this.level.clouds.forEach((cloud) => this.drawObject(cloud));
            }
        });

        this.drawObject(this.character);
        this.level.enemies.forEach((enemy) => this.drawObject(enemy));
        this.character.drawFrame(this.ctx);
        this.level.enemies.forEach((enemy) => enemy.drawFrame(this.ctx));
    }

    /**
     * Draws an object in its current direction.
     * @param {DrawableObject} object - Object to draw on the canvas.
     * @returns {void}
     */
    drawObject(object) {
        let drawX = object.x;

        if (object.otherDirection) {
            this.ctx.save();
            this.ctx.translate(object.x + object.width, 0);
            this.ctx.scale(-1, 1);
            drawX = 0;
        }

        this.ctx.drawImage(object.image, drawX, object.y, object.width, object.height);

        if (object.otherDirection) this.ctx.restore();
    }

    /**
     * Calculates the maximum horizontal character position.
     * @returns {number} Maximum allowed character position.
     */
    getMaxCharacterX() {
        return this.level.endX - this.ctx.canvas.width + this.cameraOffsetX;
    }

    /**
     * Moves the character and updates its movement state.
     * @returns {void}
     */
    moveCharacter() {
        if (this.character.isDead()) {
            this.character.isMoving = false;
            return;
        }
        const previousX = this.character.x;
        if (this.keyboard.right) {
            this.character.moveRight(this.getMaxCharacterX());
        }
        if (this.keyboard.left && this.character.x > this.level.startX) {
            this.character.moveLeft(this.level.startX);
        }
        this.character.isMoving = this.character.x !== previousX;
    }

    /**
    * Removes stomped enemies and applies damage on other collisions.
    * @returns {void}
    */
    checkEnemyLandings() {
        const enemies = this.level.enemies;

        for (let i = enemies.length - 1; i >= 0 && !this.character.isDead(); i--) {
            if (this.character.isLandingOn(enemies[i])) {
                enemies.splice(i, 1);
            } else if (this.character.isColliding(enemies[i])) {
                this.character.hit();
                this.statusBar.setPercentage(this.character.energy);
            }
        }
    }

    /**
     * Updates movement, camera position and scene rendering.
     * @returns {void}
     */
    startLoop() {
        this.frameId = requestAnimationFrame(() => {
            this.level.clouds.forEach((cloud) => cloud.moveLeft());
            this.level.enemies.forEach((enemy) => enemy.moveLeft());
            this.moveCharacter();
            this.cameraX = Math.min(0, this.cameraOffsetX - this.character.x);
            this.draw();
            this.startLoop();
        });
    }

    /**
    * Starts the walking animation for all enemies.
    * @returns {void}
    */
    startEnemyAnimation() {
        if (this.enemyAnimationIntervalId !== null) {
            return;
        }

        this.enemyAnimationIntervalId = setInterval(() => {
            this.level.enemies.forEach((enemy) => {
                enemy.playAnimation(enemy.walkingImages);
            });
        }, 200);
    }

    /**
    * Stops rendering, animations, gravity and keyboard controls.
    * @returns {void}
    */
    stopLoop() {
        cancelAnimationFrame(this.frameId);
        this.frameId = null;
        this.character.stopAnimation();
        this.stopEnemyAnimation();
        this.character.stopGravity();
        disableKeyboard();
    }

    /**
    * Stops the enemy animation timer and resets its ID.
    * @returns {void}
    */
    stopEnemyAnimation() {
        clearInterval(this.enemyAnimationIntervalId);
        this.enemyAnimationIntervalId = null;
    }
}