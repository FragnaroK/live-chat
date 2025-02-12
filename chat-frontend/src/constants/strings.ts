enum Warnings {
    SERVER_DELAY = "The server may take up to 60 seconds to respond. Please be patient, as this project is hosted on a free service. Thank you!"
}

enum Errors {
    MESSAGE_MISSING = "Please, write a message."
}

enum ServerConnection {
    PENDING = "Connecting to server...",
    CONNECTED = "Connected, fetching data...",
    DISCONNECTED = "Disconnected"
}

enum MessageHistory {
    BTN_TO_TOP = "Go To Bottom"
}

enum LoginModal {
    TITLE = "Hey there!",
    INSTRUCTIONS = "Set your username to start chatting!",

    BUTTON = "Let's go!",
    
    CHECKING_USER = "Checking user existence...",
    CREATE_IN_PROGRESS = "Creating...",
    CREATE_SUCCESS = "User created!",
    CREATE_FAILURE = "Could not create user!",

    INPUT_PLACEHOLDER = "Username",
    MISSING_USERNAME = "Username field is empty"
}

enum SettingsModal {
    TITLE = "Chat Settings",

    BTN_SAVE = "Save",
    BTN_CLOSE = "Close",
    BTN_LOGOUT = "Log Out",

    BTN_TRIGGER = "Settings"
}

enum Placeholder {
    MESSAGE_INPUT = "Type your message here...",
    SETTING_TEXT_INPUT = "Enter value"
}



export default {
    Warnings,
    Errors,
    ServerConnection,
    LoginModal,
    Placeholder,
    SettingsModal,
    MessageHistory
}