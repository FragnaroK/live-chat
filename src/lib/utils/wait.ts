const wait = {
    async: async (ms: number = 2000, cb?: () => void) => { setTimeout(() => {  Promise.resolve( cb?.() ) }, ms) },
    sync: (ms: number = 2000, cb?: () => void) => setTimeout(() => { cb?.() }, ms)
}


export default wait;