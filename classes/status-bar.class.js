/** Represents the character's health bar. */
class StatusBar extends DrawableObject {
    healthImages = [
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png",
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png",
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png",
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png",
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png",
        "assets/img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png"
    ];

    percentage = 100;

    /** Loads the health bar images and sets its position and size. */
    constructor() {
        super();
        this.loadImages(this.healthImages);
        this.x = 40;
        this.y = 0;
        this.width = 200;
        this.height = 60;
    }
}