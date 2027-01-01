/** Represents Pepe at his starting position. */
class Character extends MovableObject {
    x = 50;
    y = 150;
    groundY = 150;
    width = 150;
    height = 280;

    offset = {
        left: 29,
        right: 44,
        top: 113,
        bottom: 13
    };

    speed = 10;
    isMoving = false;
    lastActivityTime = 0;
    sleepDelay = 10000;
    animationIntervalId = null;

    idleImages = [
        "assets/img/2_character_pepe/1_idle/idle/I-1.png",
        "assets/img/2_character_pepe/1_idle/idle/I-2.png",
        "assets/img/2_character_pepe/1_idle/idle/I-3.png",
        "assets/img/2_character_pepe/1_idle/idle/I-4.png",
        "assets/img/2_character_pepe/1_idle/idle/I-5.png",
        "assets/img/2_character_pepe/1_idle/idle/I-6.png",
        "assets/img/2_character_pepe/1_idle/idle/I-7.png",
        "assets/img/2_character_pepe/1_idle/idle/I-8.png",
        "assets/img/2_character_pepe/1_idle/idle/I-9.png",
        "assets/img/2_character_pepe/1_idle/idle/I-10.png"
    ];

    sleepingImages = [
        "assets/img/2_character_pepe/1_idle/long_idle/I-11.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-12.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-13.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-14.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-15.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-16.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-17.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-18.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-19.png",
        "assets/img/2_character_pepe/1_idle/long_idle/I-20.png"
    ];

    walkingImages = [
        "assets/img/2_character_pepe/2_walk/W-21.png",
        "assets/img/2_character_pepe/2_walk/W-22.png",
        "assets/img/2_character_pepe/2_walk/W-23.png",
        "assets/img/2_character_pepe/2_walk/W-24.png",
        "assets/img/2_character_pepe/2_walk/W-25.png",
        "assets/img/2_character_pepe/2_walk/W-26.png"
    ];

    jumpingImages = [
        "assets/img/2_character_pepe/3_jump/J-34.png",
        "assets/img/2_character_pepe/3_jump/J-35.png",
        "assets/img/2_character_pepe/3_jump/J-36.png",
        "assets/img/2_character_pepe/3_jump/J-37.png",
        "assets/img/2_character_pepe/3_jump/J-38.png"
    ];

    deadImages = [
        "assets/img/2_character_pepe/5_dead/D-51.png",
        "assets/img/2_character_pepe/5_dead/D-52.png",
        "assets/img/2_character_pepe/5_dead/D-53.png",
        "assets/img/2_character_pepe/5_dead/D-54.png",
        "assets/img/2_character_pepe/5_dead/D-55.png",
        "assets/img/2_character_pepe/5_dead/D-56.png",
        "assets/img/2_character_pepe/5_dead/D-57.png"
    ];

    hurtImages = [
        "assets/img/2_character_pepe/4_hurt/H-41.png",
        "assets/img/2_character_pepe/4_hurt/H-42.png",
        "assets/img/2_character_pepe/4_hurt/H-43.png"
    ];

    /** Loads the initial character image and all animation frames. */
    constructor() {
        super();
        this.image = new Image();
        this.image.src = "assets/img/2_character_pepe/1_idle/idle/I-1.png";
        this.loadImages(this.idleImages);
        this.loadImages(this.sleepingImages);
        this.loadImages(this.walkingImages);
        this.loadImages(this.jumpingImages);
        this.loadImages(this.deadImages);
        this.loadImages(this.hurtImages);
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
        if (!this.isDead() && !this.isAboveGround()) {
            this.speedY = 20;
        }
    }

    /**
     * Displays a loaded jump frame.
     * @param {number} index - Index of the jump image.
     * @returns {void}
     */
    showJumpFrame(index) {
        let path = this.jumpingImages[index];
        let img = this.imageCache[path];

        if (img && img.complete && img.naturalWidth > 0) {
            this.image = img;
        }
    }

    /**
     * Selects a jump frame based on vertical speed.
     * @returns {void}
     */
    playJumpAnimation() {
        let index = 2;

        if (this.speedY > 10) index = 0;
        else if (this.speedY > 2.5) index = 1;
        else if (this.speedY < -10) index = 4;
        else if (this.speedY < -2.5) index = 3;

        this.showJumpFrame(index);
    }

    /**
    * Checks whether the character has been inactive long enough to sleep.
    * @returns {boolean}
    */
    isSleeping() {
        const timePassed = Date.now() - this.lastActivityTime;
        return timePassed >= this.sleepDelay;
    }

    /**
    * Chooses the animation based on movement and inactivity.
    * @returns {void}
 */
    updateAnimation() {
        if (this.isDead()) {
            this.playAnimation(this.deadImages);
        } else if (this.isHurt()) {
            this.playAnimation(this.hurtImages);
        } else if (this.isAboveGround()) {
            this.lastActivityTime = Date.now();
            this.playJumpAnimation();
        } else if (this.isMoving) {
            this.lastActivityTime = Date.now();
            this.playAnimation(this.walkingImages);
        } else {
            this.playIdleAnimation();
        }
    }

    /**
     * Selects the idle or sleeping animation.
     * @returns {void}
     */
    playIdleAnimation() {
        if (this.isSleeping()) {
            this.playAnimation(this.sleepingImages);
        } else {
            this.playAnimation(this.idleImages);
        }
    }

    /**
     * Starts the character animation timer.
     * @returns {void}
     */
    startAnimation() {
        if (this.animationIntervalId !== null) {
            return;
        }

        this.lastActivityTime = Date.now();

        this.animationIntervalId = setInterval(() => {
            this.updateAnimation();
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
