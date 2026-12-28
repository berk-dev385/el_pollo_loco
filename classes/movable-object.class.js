/** Stores the position, size and image used to draw a scene object. */
class MovableObject {
    x = 0;
    y = 0;
    width = 0;
    height = 0;
    speed = 0.15;
    image;
    imageCache = {};
    currentImage = 0;
    otherDirection = false;
    previousY = null;
    speedY = 0;
    acceleration = 2.5;
    groundY = Infinity;
    gravityIntervalId = null;
    energy = 100;
    lastHit = 0;

    offset = {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
    };

    /**
     * Draws the image boundaries for collision debugging.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     * @returns {void}
     */
    drawFrame(ctx) {
        ctx.save();
        ctx.strokeStyle = "blue";
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
        ctx.restore();
        this.drawHitbox(ctx);
    }

    /**
     * Calculates the effective hitbox in world coordinates.
     * @returns {{x: number, y: number, width: number, height: number}}
     */
    getHitbox() {
        let x = this.x + this.offset.left;
        if (this.otherDirection) x = this.x + this.offset.right;
        const y = this.y + this.offset.top;
        const width = this.width - this.offset.left - this.offset.right;
        const height = this.height - this.offset.top - this.offset.bottom;

        return { x, y, width, height };
    }

    /**
     * Draws the collision hitbox using the object's offsets.
     * @param {CanvasRenderingContext2D} ctx - Canvas drawing context.
     * @returns {void}
     */
    drawHitbox(ctx) {
        const hitbox = this.getHitbox();

        ctx.save();
        ctx.strokeStyle = "yellow";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
        ctx.restore();
    }

    /**
     * Checks whether two hitboxes overlap.
     * @param {MovableObject} otherObject - Object to check against.
     * @returns {boolean} Whether the hitboxes overlap.
     */
    isColliding(otherObject) {
        const a = this.getHitbox();
        const b = otherObject.getHitbox();

        return a.x + a.width > b.x &&
            a.x < b.x + b.width &&
            a.y + a.height > b.y &&
            a.y < b.y + b.height;
    }

    /**
     * Checks whether the object lands on another object from above.
     * @param {MovableObject} otherObject - Object to land on.
     * @returns {boolean} Whether the object lands on the other object.
     */
    isLandingOn(otherObject) {
        if (this.previousY === null || this.y <= this.previousY) return false;

        const previousBottom = this.previousY + this.height - this.offset.bottom;
        const enemyTop = otherObject.getHitbox().y;

        return previousBottom <= enemyTop && this.isColliding(otherObject);
    }

    /**
    * Applies five damage unless the object is still hurt.
    * @returns {void}
    */
    hit() {
        if (this.isHurt()) {
            return;
        }
        this.energy -= 5;

        if (this.energy < 0) {
            this.energy = 0;
        }
        if (!this.isDead()) {
            this.lastHit = new Date().getTime();
        }
    }

    /**
     * Checks whether the object has no energy left.
     * @returns {boolean} True if energy is zero.
     */
    isDead() {
        return this.energy === 0;
    }

    /**
     * Checks whether the last hit occurred less than 1.5 seconds ago.
     * @returns {boolean} True if the object is still hurt.
     */
    isHurt() {
        const now = new Date().getTime();
        const timePassed = (now - this.lastHit) / 1000;
        return this.lastHit > 0 && timePassed < 1.5;
    }

    /**
    * Moves the object to the left using its current speed.
    * @returns {void}
    */
    moveLeft() {
        this.x -= this.speed;
    }

    /**
     * Checks whether the object is above its ground level.
     * @returns {boolean}
     */
    isAboveGround() {
        return this.y < this.groundY;
    }

    /**
     * Calculates one vertical movement step.
     * @returns {void}
     */

    applyGravity() {
        this.previousY = this.y;
        if (this.isAboveGround() || this.speedY > 0) {
            this.y -= this.speedY;
            this.speedY -= this.acceleration;
            if (this.y >= this.groundY) {
                this.y = this.groundY;
                this.speedY = 0;
            }
        }
    }

    /**
     * Starts the gravity timer at 25 steps per second.
     * @param {Function} onGravityStep - Runs after each gravity step.
     * @returns {void}
     */
    startGravity(onGravityStep) {
        if (this.gravityIntervalId !== null) {
            return;
        }

        this.gravityIntervalId = setInterval(() => {
            this.applyGravity();
            onGravityStep();
        }, 1000 / 25);
    }

    /**
     * Stops the gravity timer and resets its ID.
     * @returns {void}
     */
    stopGravity() {
        clearInterval(this.gravityIntervalId);
        this.gravityIntervalId = null;
    }

    /**
    * Starts loading images and stores them in the image cache.
    * @param {string[]} imagePaths - Paths to the images.
    * @returns {void}
    */
    loadImages(imagePaths) {
        imagePaths.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
    * Selects the next loaded animation frame.
    * @param {string[]} imagePaths - Ordered animation image paths.
    * @returns {void}
    */
    playAnimation(imagePaths) {
        let index = this.currentImage % imagePaths.length;
        let path = imagePaths[index];
        let img = this.imageCache[path];

        if (img && img.complete && img.naturalWidth > 0) {
            this.image = img;
            this.currentImage++;
        }
    }

}