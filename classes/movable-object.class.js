/** Stores the position, size and image used to draw a scene object. */
class MovableObject {
    x = 0;
    y = 0;
    width = 0;
    height = 0;
    image;
    imageCache = {};
    currentImage = 0;
    otherDirection = false;

    /**
    * Starts loading images and stores them in the image cache.
    * @param {string[]} imagePaths - Paths to the images.
    * @returns {void}
    */
    loadImages(imagePaths) {
        imagePaths.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
    * Selects the next loaded animation frame.
    * @param {string[]} imagePaths - Ordered animation image paths.
    * @returns {void}
    */
    playAnimation(imagePaths) {
        let index = this.currentImage % imagePaths.length;
        let path = imagePaths[index];
        let img = this.imageCache[path];

        if (img && img.complete && img.naturalWidth > 0) {
            this.image = img;
            this.currentImage++;
        }
    }

}