const canvas = document.getElementById("canvas");
const world = new World(canvas);

let loadedImages = 0;

function checkLoadedImages() {
    loadedImages++;

    if (loadedImages === 3) {
        world.draw();
    }
}

world.character.image.onload = checkLoadedImages;
world.chicken.image.onload = checkLoadedImages;
world.cloud.image.onload = checkLoadedImages;