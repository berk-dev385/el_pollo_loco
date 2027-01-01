/** Represents a small chicken enemy in the scene. */
class SmallChicken extends MovableObject {
    x = 650;
    y = 380;
    width = 50;
    height = 50;

    offset = {
        left: 6,
        right: 6,
        top: 4,
        bottom: 5
    };

    speed = 0.9;

    walkingImages = [
        "assets/img/3_enemies_chicken/chicken_small/1_walk/1_w.png",
        "assets/img/3_enemies_chicken/chicken_small/1_walk/2_w.png",
        "assets/img/3_enemies_chicken/chicken_small/1_walk/3_w.png"
    ];

    /** Loads the walking images and selects the first frame. */
    constructor() {
        super();
        this.loadImages(this.walkingImages);
        this.image = this.imageCache[this.walkingImages[0]];
    }
}