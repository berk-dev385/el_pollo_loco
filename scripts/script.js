const canvas = document.getElementById("canvas");
const world = new World(canvas);

let loadedImages = 0;

/**
 * Counts successful image loads and draws the preview when the third image loads.
 * @returns {void}
 */
function checkLoadedImages() {
    loadedImages++;

    if (loadedImages === 3) {
        world.draw();
    }
}

world.character.image.onload = checkLoadedImages;
world.chicken.image.onload = checkLoadedImages;
world.cloud.image.onload = checkLoadedImages;