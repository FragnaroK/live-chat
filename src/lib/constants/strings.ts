export default class Strings {
	static readonly Warnings = {
		SERVER_DELAY:
			"The server may take up to 60 seconds to respond. Please be patient, as this project is hosted on a free service. Thank you!",
	} as const;

	static readonly Errors = {
		SERVER_ERROR: "An unexpected error occurred.",
		CORS: "Connection blocked by CORS policy.",
	} as const;

	static readonly ServerConnection = {
		PENDING: "Connecting to server",
		CONNECTED: "Awaiting for new messages",
		DISCONNECTED: "Disconnected",
	} as const;
}
