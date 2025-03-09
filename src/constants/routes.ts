const Routes = {
    DOCS: {
        path: '/api-docs',
        basename: '/api-docs'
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
            SIGNIN: {
                basename: '/join',
                path: '/chat/users/login',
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
    },
} as const;

export default Routes;
