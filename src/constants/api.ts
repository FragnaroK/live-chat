const API = {
    DOCS: {
        path: '/api-docs',
        basename: '/api-docs',
    },
    HEALTH: {
        path: '/healthz',
        basename: '/healthz',
    },
    ROOT: {
        path: '/chat',
        basename: '/chat',
        USERS: {
            path: '/chat/users',
            basename: '/users',
            LOGIN: {
                basename: '/login',
                path: '/chat/users/login',
            },
            SIGNUP: {
                basename: '/join',
                path: '/chat/users/join',
            },
            USER_EXIST: {
                basename: '/user_exist',
                path: '/chat/users/user_exist',
            },
        },
        MESSAGES: {
            basename: '/messages',
            path: '/chat/messages',
        },
    }
};


export default API;
