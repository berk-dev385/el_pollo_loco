/** Represents a collectible coin in the game world. */
class Coin extends MovableObject {
    width = 120;
    height = 120;

    offset = {
        left: 41,
        right: 41,
        top: 41,
        bottom: 41
    };

    /**
     * Creates a coin at the specified position.
     * @param {number} x - Horizontal position.
     * @param {number} y - Vertical position.
     */
    constructor(x, y) {
        super();
        this.x = x;
        this.y = y;
        const path = "assets/img/8_coin/coin_1.png";
        this.loadImages([path]);
        this.image = this.imageCache[path];
    }
}