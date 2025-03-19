export const API = {
	path: "/chat",
	basename: "/chat",
	USERS: {
		path: "/chat/users",
		basename: "/users",
		LOGIN: {
			basename: "/login",
			path: "/chat/users/login",
		},
		SIGNUP: {
			basename: "/join",
			path: "/chat/users/join",
		},
		USER_EXIST: {
			basename: "/user_exist",
			path: "/chat/users/user_exist",
		},
	},
	MESSAGES: {
		basename: "/messages",
		path: "/chat/messages",
		socket: "/chat/messages",
	},
} as const;

export default API;
