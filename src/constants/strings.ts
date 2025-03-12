import { AuthEvent } from "./user"

const Warnings = {
    SERVER_DELAY: "The server may take up to 60 seconds to respond. Please be patient, as this project is hosted on a free service. Thank you!"
} as const

const Errors = {
    MESSAGE_MISSING: "Please, write a message.",
    SERVER_ERROR: "An unexpected error occurred."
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

const AuthStateLabel: Record<AuthEvent, string> = {
    CHECKING_EXISTENCE: "Checking user",
    USER_FOUND: "User found!",
    USER_NOT_FOUND: "Could not find user, please login",
    USER_CREATION_PENDING: "Creating user",
    USER_CREATION_FAILED: "Could not create user!",
    USER_CREATION_SUCCESS: "User created!",
    USER_LOGGED_IN: "User logged in!",
    USER_TOKEN_EXPIRED: "Token expired",
    USER_UNAUTHORIZED: "Unauthorized",
} as const

const MessageHistory = {
    BTN_TO_TOP: "Go To Bottom"
} as const

const LoginModal = {
    TITLE: "Hey there!",
    INSTRUCTIONS: "Set your username to start chatting!",
    
    INPUT_PLACEHOLDER: "Username",
    INPUT_PWD_PLACEHOLDER: "Password",
    MISSING_USERNAME: "Username field is empty",
    
    BUTTON: "Let's go!",

    CHECKING_USER: AuthStateLabel.CHECKING_EXISTENCE,
    CREATE_IN_PROGRESS: AuthStateLabel.USER_CREATION_PENDING,
    CREATE_SUCCESS: AuthStateLabel.USER_CREATION_SUCCESS,
    CREATE_FAILURE: AuthStateLabel.USER_CREATION_FAILED,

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

export default {
    Warnings,
    Errors,
    ServerConnection,
    LoginModal,
    ErrorModal,
    Placeholder,
    SettingsModal,
    HelpModal,
    MessageHistory,
    AuthStateLabel
}