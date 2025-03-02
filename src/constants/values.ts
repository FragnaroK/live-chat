const Username = {
	MAX_LENGTH: 30,
	MIN_LENGTH: 3,
	PATTERN: "^(?!.* )[A-Za-z][A-Za-z0-9]*$",
    HINTS: "Must be 3 to 30 characters, containing only letters or numbers"
} as const;

export default {
	Username,
};
