// Function that checks if the UUID is unique and iterates through an ChatUserScheme array to check if the UUID is unique

import type { ChatUserSchema } from '@Interface/schemas';

export default function isUnique(uuid: string, users: ChatUserSchema[]): boolean {
    for (const element of users) {
        if (element.userId === uuid) {
            return false;
        }
    }

    return true;
}
