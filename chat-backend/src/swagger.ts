import swaggerAutogen from 'swagger-autogen';

const doc = {
    info: {
        title: 'Live Chat API',
        description: 'Live Chat API Documentation',
    },
    host: 'localhost:5000/chat',
};

const outputFile = './build/src/apidoc.json';
const routes = ['./src/routes/index.ts'];

/* NOTE: If you are using the express Router, you must pass in the 'routes' only the 
root file where the route starts, such as index.js, app.js, routes.js, etc ... */

swaggerAutogen()(outputFile, routes, doc);
