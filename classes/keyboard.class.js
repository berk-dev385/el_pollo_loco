/** Stores the current state of the keyboard controls. */
class Keyboard {
    left = false;
    right = false;
    up = false;
    down = false;
    space = false;

    /**
     * Resets all keyboard controls.
     * @returns {void}
     */
    reset() {
        this.left = false;
        this.right = false;
        this.up = false;
        this.down = false;
        this.space = false;
    }
}
