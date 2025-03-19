export default class Keyboard {
    static readonly Key = {
        ENTER: "Enter",
        SHIFT: "Shift"
    } as const;

    static getKeys() {
        return Object.values(Keyboard.Key);
    }
}