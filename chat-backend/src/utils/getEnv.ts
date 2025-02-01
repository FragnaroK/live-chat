export default function getEnv<T = string>(value: string | undefined, fallback?: T): T {
    if (value !== undefined) {
        if (typeof fallback === 'string' || fallback === undefined) {
            return value as unknown as T;
        }
        try {
            return JSON.parse(value) as T;
        } catch (e) {
            throw new Error(`Cannot parse value: ${value}`);
        }
    }
    if (fallback !== undefined) {
        return fallback;
    }

    // Default behavior when neither value nor fallback is provided
    if (typeof fallback === 'number') {
        return 0 as unknown as T;
    }
    if (typeof fallback === 'boolean') {
        return false as unknown as T;
    }

    return '' as unknown as T;
}
