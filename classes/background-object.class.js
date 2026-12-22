/**
 * Represents a background layer in the game world.
 */
class BackgroundObject extends MovableObject {
    y = 0;
    width = 720;
    height = 480;

    /**
     * Creates a background object at the given horizontal position.
     * @param {string} imagePath - Path to the background image.
     * @param {number} x - Horizontal position in the game world.
     */
    constructor(imagePath, x) {
        super();
        this.x = x;
        this.image = new Image();
        this.image.src = imagePath;
    }
}
