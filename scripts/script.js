const canvas = document.getElementById("canvas");
const world = new World(canvas);

world.character.image.onload = function () {
    world.draw();
};
