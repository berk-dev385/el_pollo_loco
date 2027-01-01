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
        this.setPercentage(100);
    }
    /**
     * Determines the image index for the current health percentage.
     * @returns {number} The matching health image index.
     */
    resolveImageIndex() {
        if (this.percentage >= 100) {
            return 5;
        } else if (this.percentage >= 80) {
            return 4;
        } else if (this.percentage >= 60) {
            return 3;
        } else if (this.percentage >= 40) {
            return 2;
        } else if (this.percentage >= 20) {
            return 1;
        }
        return 0;
    }

    /**
     * Updates the health percentage and selects the matching image.
     * @param {number} percentage - The current health percentage.
     * @returns {void}
     */
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.healthImages[this.resolveImageIndex()];
        this.image = this.imageCache[path];
    }
}