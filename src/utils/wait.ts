const wait = {
    async: async (ms: number = 2000, cb?: () => void) => { setTimeout(() => { cb?.(); Promise.resolve() }, ms) },
    sync: (ms: number = 2000, cb?: () => void) => setTimeout(() => { cb?.() }, ms)
}


export default wait;