import { ChatMessage } from "@Types/common";

// Util function that compares an array of ChatMessage objects and returns true if they are equal, false otherwise
export const isEqual = (a: ChatMessage[], b: ChatMessage[]): boolean => {
    if (a.length !== b.length) return false;

    const aux_a = a.sort((a, b) => a.user.username.localeCompare(b.user.username));
    const aux_b = b.sort((a, b) => a.user.username.localeCompare(b.user.username));

    for (let i = 0; i < aux_a.length; i++) {
        if (aux_a[i].user !== aux_b[i].user || aux_a[i].message !== aux_b[i].message) {
            return false;
        }
    }

    return true;
};