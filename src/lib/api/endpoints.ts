const API = {
	VERSION: "/v1",
	HEALTH: {
		path: "/healthz",
		basename: "/healthz",
	},
	DOCS: {
		path: "/chat/docs",
		basename: "/docs",
	},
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
};

export function getApiPath(path: string): string {
	return `${API.VERSION}${path}`;
}

export default API;
