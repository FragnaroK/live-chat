import { AuthEvent } from "@Types/auth"

const Warnings = {
    SERVER_DELAY: "The server may take up to 60 seconds to respond. Please be patient, as this project is hosted on a free service. Thank you!"
} as const

const Errors = {
    MESSAGE_MISSING: "Please, write a message.",
    SERVER_ERROR: "An unexpected error occurred.",
    CORS: "Connection blocked by CORS policy."

} as const

const Placeholder = {
    MESSAGE_INPUT: "Type your message here...",
    SETTING_TEXT_INPUT: "Enter value",
    MESSAGE_PREVIEW: "> Please start writting a message"
} as const

const ServerConnection = {
    PENDING: "Connecting to server",
    CONNECTED: "Connected, fetching data",
    DISCONNECTED: "Disconnected"
} as const

const AuthStateLabel: Partial<Record<AuthEvent, string>> = {
    CHECKING_EXISTENCE: "Checking user",
    USER_FOUND: "User found!",
    USER_NOT_FOUND: "Could not find user, please login",
    USER_LOGGED_IN: "User logged in!",
    USER_TOKEN_EXPIRED: "Token expired",
    USER_UNAUTHORIZED: "Unauthorized, please try again.",
} as const

const MessageHistory = {
    BTN_TO_TOP: "Go To Bottom"
} as const

const AuthModal = {
    TITLE: "Hey there!",
    INSTRUCTIONS: "If you already have an account, click on 'Log In'. If not, create a new account clicking on 'Sign Up'."
} as const

const LoginModal = {
    INSTRUCTIONS: "Log In to start chatting!",
    
    INPUT_PLACEHOLDER: "Username",
    INPUT_PWD_PLACEHOLDER: "Password",
    MISSING_USERNAME: "Username field is empty",
    
    BUTTON: "Let's go!",

    CHECKING_USER: AuthStateLabel.CHECKING_EXISTENCE,
    LOGIN_IN_PROGRESS: "Logging in...",
    LOGIN_SUCCESS: "Logged In!",
    LOGIN_FAILED: "User login failed!",

    ON_SUCCESS_TOAST: "Logged In! You're ready to chat!",
    ON_MISSING_VALUE_TOAST: "Username or password missing!"

} as const

const SignupModal = {
    INSTRUCTIONS: "Set your username to start chatting!",
    
    INPUT_PLACEHOLDER: "Username",
    INPUT_PWD_PLACEHOLDER: "Password",
    
    BUTTON: "Let's go!",

    CHECKING_USER: AuthStateLabel.CHECKING_EXISTENCE,
    CREATE_IN_PROGRESS: "Creating user",
    CREATE_SUCCESS: "User created!",
    CREATE_FAILED: "Could not create user!",

    ON_SUCCESS_TOAST: "User created! You're ready to chat!",
    ON_MISSING_VALUE_TOAST: "Username or password missing, user not created!"

} as const

const SettingsModal = {
    TITLE: "Chat Settings",
    BTN_SAVE: "Save",
    BTN_CLOSE: "Close",
    BTN_LOGOUT: "Log Out",
    BTN_TRIGGER: "Settings"
} as const

const HelpModal = {
    TITLE: "Chat Usage",
    BTN_CLOSE: "Close",
    BTN_TRIGGER: "Help"
} as const;

const ErrorModal = {
    TITLE: "Ups! Something went wrong!"
} as const  

const Strings = {
    Warnings,
    Errors,
    ServerConnection,
    LoginModal,
    ErrorModal,
    Placeholder,
    SettingsModal,
    HelpModal,
    MessageHistory,
    AuthStateLabel,
    SignupModal,
    AuthModal
}

export default Strings;