const canvas = document.getElementById("canvas");
const world = new World(canvas);
const totalImages = 3 + world.backgroundObjects.length;

let loadedImages = 0;

/**
 * Counts successful image loads and draws the preview when all images are loaded.
 * @returns {void}
 */
function checkLoadedImages() {
    loadedImages++;

    if (loadedImages === totalImages) {
        world.draw();
    }
}

world.character.image.onload = checkLoadedImages;
world.chicken.image.onload = checkLoadedImages;
world.cloud.image.onload = checkLoadedImages;

world.backgroundObjects.forEach((background) => {
    background.image.onload = checkLoadedImages;
});

/**
 * Starts the rendering loop of the game world.
 * @returns {void}
 */
function startGame() {
    if (loadedImages < totalImages || world.frameId !== null) {
        return;
    }

    document.getElementById("startButton").hidden = true;
    world.startLoop();
}