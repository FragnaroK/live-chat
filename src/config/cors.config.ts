import cors from 'cors';
import getEnv from '@Util/getEnv';

const Cors: cors.CorsOptions = {
    methods: ['GET', 'POST'],
    origin: getEnv('ORIGIN', process.env.ORIGIN).split(','),
    
} as const

export default Cors;