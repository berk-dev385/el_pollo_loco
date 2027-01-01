/** Represents a chicken enemy in the scene. */
class Chicken extends MovableObject {
    x = 490;
    y = 350;
    width = 80;
    height = 80;

    offset = {
        left: 2,
        right: 2,
        top: 5,
        bottom: 8
    };

    speed = 0.75;

    walkingImages = [
        "assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png",
        "assets/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png",
        "assets/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png"
    ];

    /** Loads the walking images and selects the first frame. */
    constructor() {
        super();
        this.loadImages(this.walkingImages);
        this.image = this.imageCache[this.walkingImages[0]];
    }
}