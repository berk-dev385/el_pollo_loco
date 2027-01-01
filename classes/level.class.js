/**
 * Represents the objects and boundaries of a game level.
 */
class Level {
    enemies;
    clouds;
    startX;
    endX;
    backgroundObjects;
    coins = [];
    bottles = [];

    /**
     * Creates a level with its game objects and horizontal boundaries.
     * @param {Chicken[]} enemies - Enemies in the level.
     * @param {Cloud[]} clouds - Clouds in the level.
     * @param {BackgroundObject[]} backgroundObjects - Ordered background layers.
     */
    constructor(enemies, clouds, backgroundObjects) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.startX = this.backgroundObjects[0].x;
        this.endX = this.calculateEndX();
    }

    /**
     * Calculates the right boundary of the level.
     * @returns {number} Horizontal position of the right level edge.
     */
    calculateEndX() {
        const lastBackground = this.backgroundObjects[this.backgroundObjects.length - 1];

        return lastBackground.x + lastBackground.width;
    }
}