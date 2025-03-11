export default function getEnv<T = string>(name: string, value?: string, fallback?: T): T {
    if (value !== undefined) {
        if (typeof fallback === 'string' || fallback === undefined) {
            return value as unknown as T;
        }
        try {
            return JSON.parse(value) as T;
        } catch (e) {
            throw new Error(`getEnv: Cannot parse value: "${value}"`);
        }
    }
    
    if (fallback !== undefined) {
        return fallback;
    }

    throw new Error(`getEnv: Env variable "${name}" not found`);
}
