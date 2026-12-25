/** Represents a chicken enemy in the scene. */
class Chicken extends MovableObject {
    x = 490;
    y = 350;
    width = 80;
    height = 80;

    /** Starts loading the first walking frame for the chicken. */
    constructor() {
        super();
        this.image = new Image();
        this.image.src = "assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png";
    }
}