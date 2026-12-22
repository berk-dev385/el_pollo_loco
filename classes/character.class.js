class Character extends MovableObject {
    x = 50;
    y = 150;
    width = 150;
    height = 280;

    constructor() {
        super();
        this.image = new Image();
        this.image.src = "assets/img/2_character_pepe/1_idle/idle/I-1.png";
    }
}
