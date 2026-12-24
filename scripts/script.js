const canvas = document.getElementById("canvas");
const world = new World(canvas);

const gameObjects = [world.character].concat(
    world.level.enemies,
    world.level.clouds,
    world.level.backgroundObjects
);

const totalImages = gameObjects.length;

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

gameObjects.forEach((object) => {
    object.image.onload = checkLoadedImages;
});

/**
 * Starts the rendering loop and character animation.
 * @returns {void}
 */
function startGame() {
    if (loadedImages < totalImages || world.frameId !== null) {
        return;
    }

    document.getElementById("startButton").hidden = true;
    world.startLoop();
    world.character.startAnimation();
}
