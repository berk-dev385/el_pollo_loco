/** Represents the cloud layer behind the characters. */
class Cloud extends MovableObject {
    x = 0;
    y = 0;
    width = 720;
    height = 405;

    /** Starts loading the cloud image. */
    constructor() {
        super();
        this.image = new Image();
        this.image.src = "assets/img/5_background/layers/4_clouds/1.png";
    }
    /** Moves the cloud slightly to the left. */
    moveLeft() {
        this.x -= 0.15;
    }
}