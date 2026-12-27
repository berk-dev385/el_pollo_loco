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
 * Starts rendering, keyboard controls, animation and gravity.
 * @returns {void}
 */
function startGame() {
    if (loadedImages < totalImages || world.frameId !== null) {
        return;
    }

    document.getElementById("startButton").hidden = true;
    enableKeyboard();
    world.startLoop();
    world.character.startAnimation();
    world.startEnemyAnimation();
    world.character.startGravity(() => world.checkEnemyLandings());
}

/**
 * Activates keyboard controls and triggers a jump on Space.
 * @param {KeyboardEvent} event - Keyboard press event.
 * @returns {void}
 */
function handleKeyDown(event) {
    updateKeyState(event, true);

    if (event.code === "Space") {
        event.preventDefault();

        if (!event.repeat) {
            world.character.jump();
        }
    }
}

/**
 * Deactivates a keyboard control when a key is released.
 * @param {KeyboardEvent} event - Keyboard release event.
 * @returns {void}
 */
function handleKeyUp(event) {
    updateKeyState(event, false);
}

/**
 * Updates the state of the corresponding keyboard control.
 * @param {KeyboardEvent} event - Current keyboard event.
 * @param {boolean} isPressed - Whether the key is pressed.
 * @returns {void}
 */
function updateKeyState(event, isPressed) {
    const keyboard = world.keyboard;

    if (event.code === "ArrowLeft") keyboard.left = isPressed;
    if (event.code === "ArrowRight") keyboard.right = isPressed;
    if (event.code === "ArrowUp") keyboard.up = isPressed;
    if (event.code === "ArrowDown") keyboard.down = isPressed;
    if (event.code === "Space") keyboard.space = isPressed;
}

/**
 * Clears all active keyboard controls.
 * @returns {void}
 */
function resetKeyboard() {
    world.keyboard.reset();
}

/**
 * Enables keyboard controls for the current game.
 * @returns {void}
 */
function enableKeyboard() {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", resetKeyboard);
}

/**
 * Removes keyboard controls and resets their state.
 * @returns {void}
 */
function disableKeyboard() {
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("keyup", handleKeyUp);
    window.removeEventListener("blur", resetKeyboard);
    resetKeyboard();
}

