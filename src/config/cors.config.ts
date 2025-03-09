import cors from 'cors';

const Cors: cors.CorsOptions = {
    methods: ['GET', 'POST'],
} as const

export default Cors;