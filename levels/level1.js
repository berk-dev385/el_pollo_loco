/**
 * Creates the first game level.
 * @returns {Level} A new instance of the first level.
 */
function createLevel1() {
    return new Level(
        [new Chicken(), new SmallChicken()],
        [new Cloud()],
        createBackgroundObjects()
    );
}

/**
 * Creates the background sections of the first level.
 * @returns {BackgroundObject[]} All background layers.
 */
function createBackgroundObjects() {
    const backgroundObjects = [];

    addBackgroundSection(backgroundObjects, 1, 0);
    addBackgroundSection(backgroundObjects, 2, getNextBackgroundX(backgroundObjects));
    addBackgroundSection(backgroundObjects, 1, getNextBackgroundX(backgroundObjects));

    return backgroundObjects;
}

/**
 * Calculates the next section position with a one-pixel overlap.
 * @param {BackgroundObject[]} backgroundObjects - Existing background layers.
 * @returns {number} Horizontal position of the next section.
 */
function getNextBackgroundX(backgroundObjects) {
    const lastBackground = backgroundObjects[backgroundObjects.length - 1];

    return lastBackground.x + lastBackground.width - 1;
}

/**
 * Adds a complete background section.
 * @param {BackgroundObject[]} backgroundObjects - Target array.
 * @param {number} variant - Landscape image variant.
 * @param {number} x - Horizontal position of the section.
 * @returns {void}
 */
function addBackgroundSection(backgroundObjects, variant, x) {
    backgroundObjects.push(
        new BackgroundObject("assets/img/5_background/layers/air.png", x),
        new BackgroundObject(`assets/img/5_background/layers/3_third_layer/${variant}.png`, x),
        new BackgroundObject(`assets/img/5_background/layers/2_second_layer/${variant}.png`, x),
        new BackgroundObject(`assets/img/5_background/layers/1_first_layer/${variant}.png`, x)
    );
}