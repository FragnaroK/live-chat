import React, { createContext, ReactNode, useCallback, useMemo, useReducer } from "react";
import { ChatUser } from "../types";
import ChatApi from "../services/ChatApi";
import LocalStorageManager from "../services/LocalStorageManager";
import useMountEffect from "../hooks/useMountEffect";
import toast from "react-hot-toast";
import Logger from "node-logger-web";

// Action types
enum UserActionType {
  CHECKING_EXISTENCE = "CHECKING_EXISTENCE",
  USER_FOUND = "USER_FOUND",
  USER_NOT_FOUND = "USER_NOT_FOUND",
  USER_CREATION_SUCCESS = "USER_CREATION_SUCCESS",
  USER_CREATION_FAILED = "USER_CREATION_FAILED",
}

// State interface
interface UserState {
  user: ChatUser | null;
  isChecking: boolean;
}

// Action types
type UserAction =
  | { type: UserActionType.CHECKING_EXISTENCE }
  | { type: UserActionType.USER_FOUND; payload: ChatUser }
  | { type: UserActionType.USER_NOT_FOUND }
  | { type: UserActionType.USER_CREATION_SUCCESS; payload: ChatUser }
  | { type: UserActionType.USER_CREATION_FAILED };

// Reducer function
const userReducer = (state: UserState, action: UserAction): UserState => {
  switch (action.type) {
    case UserActionType.CHECKING_EXISTENCE:
      return { ...state, isChecking: true };
    case UserActionType.USER_FOUND:
      return { user: action.payload, isChecking: false };
    case UserActionType.USER_NOT_FOUND:
      return { user: null, isChecking: false };
    case UserActionType.USER_CREATION_SUCCESS:
      return { user: action.payload, isChecking: false };
    case UserActionType.USER_CREATION_FAILED:
      return { ...state, isChecking: false };
    default:
      return state;
  }
};

// Context props
interface UserContextProps {
  user: ChatUser | null;
  isChecking: boolean;
  newUser: (username: string) => void;
}

// Create Context
const UserContext = createContext<UserContextProps | undefined>(undefined);
const log = new Logger('Context<UserProvider>', import.meta.env.DEV);

const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, { user: null, isChecking: true });

  const localStorageManager = useMemo(() => new LocalStorageManager("fcan_live_chat"), []);
  const chatApi = useMemo(() => new ChatApi(import.meta.env.VITE_API_URL, state.user), [state.user]);

  // Fetch user from API
  const fetchUser = useCallback(async (userId: string) => {
    try {
      log.d("Fetching user with ChatApi...");
      const fetchedUser = await chatApi.fetchUser(userId);
      if (fetchedUser) {
        dispatch({ type: UserActionType.USER_FOUND, payload: fetchedUser });
      }
    } catch (error) {
      log.e("Error fetching user:", error);
      dispatch({ type: UserActionType.USER_NOT_FOUND });
    }
  }, [chatApi]);

  // Create new user
  const newUser = useCallback(
    async (username: string) => {
      log.d("Creating new user");

      if (!username) return toast.error("Username missing, user not created!");

      dispatch({ type: UserActionType.CHECKING_EXISTENCE });

      const color = "#000000".replace(/0/g, () => (~~(Math.random() * 16)).toString(16));
      try {
        const newUser = await chatApi.createUser(username, color);
        if (newUser) {
          localStorageManager.setItem(newUser);
          dispatch({ type: UserActionType.USER_CREATION_SUCCESS, payload: newUser });
        } else {
          throw new Error("User creation failed");
        }
      } catch (error) {
        log.e("Error creating user:", error);
        toast.error("Could not create user!");
        dispatch({ type: UserActionType.USER_CREATION_FAILED });
      }
    },
    [chatApi, localStorageManager]
  );

  // Load user on mount
  useMountEffect(() => {
    async function checkUser() {
      dispatch({ type: UserActionType.CHECKING_EXISTENCE });

      const storedUser = localStorageManager.getItem<ChatUser>();
      if (!storedUser?.userId) {
        log.e('User non-existent in this client');
        dispatch({ type: UserActionType.USER_NOT_FOUND });
        return;
      }

      // Try fetching the latest user data
      await fetchUser(storedUser.userId)
        .catch((err) => {
          log.e(`Error fetching user: ${storedUser.username} (${storedUser.userId})`, err);
        });
    }

    checkUser();
  });

  const value = useMemo(() => ({ user: state.user, isChecking: state.isChecking, newUser }), [
    newUser,
    state.user,
    state.isChecking,
  ]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export { UserProvider, UserContext };
