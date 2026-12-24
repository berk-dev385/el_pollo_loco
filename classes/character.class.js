/** Represents Pepe at his starting position. */
class Character extends MovableObject {
    x = 50;
    y = 150;
    groundY = 150;
    width = 150;
    height = 280;
    speed = 10;
    animationIntervalId = null;

    walkingImages = [
        "assets/img/2_character_pepe/2_walk/W-21.png",
        "assets/img/2_character_pepe/2_walk/W-22.png",
        "assets/img/2_character_pepe/2_walk/W-23.png",
        "assets/img/2_character_pepe/2_walk/W-24.png",
        "assets/img/2_character_pepe/2_walk/W-25.png",
        "assets/img/2_character_pepe/2_walk/W-26.png"
    ];

    /** Starts loading the first idle frame for Pepe. */
    constructor() {
        super();
        this.image = new Image();
        this.image.src = "assets/img/2_character_pepe/1_idle/idle/I-1.png";
        this.loadImages(this.walkingImages);
    }

    /**
     * Moves the character right within the level boundary.
     * @param {number} maxX - Maximum allowed horizontal position.
     * @returns {void}
     */
    moveRight(maxX) {
        this.x = Math.min(this.x + this.speed, maxX);
        this.otherDirection = false;
    }

    /**
     * Moves the character left within the level boundary.
     * @param {number} minX - Minimum allowed horizontal position.
     * @returns {void}
     */
    moveLeft(minX) {
        this.x = Math.max(this.x - this.speed, minX);
        this.otherDirection = true;
    }

    /**
     * Starts a jump when the character is on the ground.
     * @returns {void}
     */
    jump() {
        if (!this.isAboveGround()) {
            this.speedY = 20;
        }
    }

    /**
    * Starts the walking animation timer.
    * @returns {void}
    */
    startAnimation() {
        if (this.animationIntervalId !== null) {
            return;
        }

        this.animationIntervalId = setInterval(() => {
            this.playAnimation(this.walkingImages);
        }, 100);
    }
    /**
    * Stops the animation timer and resets its ID.
    * @returns {void}
    */
    stopAnimation() {
        clearInterval(this.animationIntervalId);
        this.animationIntervalId = null;
    }

}
