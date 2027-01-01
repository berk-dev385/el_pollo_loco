/** Represents an object that can be drawn on the canvas. */
class DrawableObject {
    x = 0;
    y = 0;
    width = 0;
    height = 0;
    image;
    imageCache = {};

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
}