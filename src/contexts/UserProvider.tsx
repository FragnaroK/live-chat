import React, { createContext, ReactNode, useCallback, useEffect, useMemo, useReducer } from "react";
import toast from "react-hot-toast";
import Logger from "node-logger-web";
import storage from "@Const/localStorage";
import { ChatUser } from "@Types/common";
import ChatApi from "@Class/ChatApi";
import LocalStorageManager from "@Service/LocalStorageManager";
import { UserActionType } from "@Const/user";
import { UserState, UserAction, UserContextProps } from "@Types/providers";
import AppError, { ErrorCode, ErrorType } from "@App/classes/Error";
import getEnv from "@Util/getEnv";
import { useErrorBoundary } from "react-error-boundary";

const UserContext = createContext<UserContextProps | undefined>(undefined);
const log = new Logger('Context<UserProvider>', getEnv("LOGGING", import.meta.env.VITE_LOGGING) === 'true');

const userReducer = (state: UserState, action: UserAction): UserState => {
  if ([UserActionType.USER_CREATION_SUCCESS, UserActionType.USER_FOUND].includes(action.type) && action.payload) {
    return { user: action.payload, isChecking: false, currentState: action.type }
  }

  if ([UserActionType.CHECKING_EXISTENCE, UserActionType.USER_CREATION_PENDING].includes(action.type)) {
    return { ...state, isChecking: true, currentState: action.type }
  }

  return { ...state, isChecking: false, currentState: action.type }
};

const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

  const { showBoundary } = useErrorBoundary();
  const [state, dispatch] = useReducer(userReducer, { user: null, isChecking: true, currentState: null });

  const localStorageManager = useMemo(() => new LocalStorageManager(storage.chat), []);
  const chatApi = useMemo(() => new ChatApi(getEnv("API_URL", import.meta.env.VITE_API_URL), state.user), [state.user]);

  const fetchUser = useCallback(async (userId: string) => {
    await chatApi.fetchUser(userId)
      .then((user) => {
        log.d("User found!", user);
        dispatch({ type: UserActionType.USER_FOUND, payload: user });
      })
      .catch((error) => {
        log.e("Error fetching user:", error.message);
        dispatch({ type: UserActionType.USER_NOT_FOUND });

        if (error.options.type === ErrorType.CORS) {
          showBoundary(new AppError(ErrorCode.NOT_AUTHORIZED, "Connection blocked by CORS policy", {
            logger: log,
            data: error
          }))
        }
      })
  }, [chatApi]);

  const createUser = useCallback(
    async (username: string) => {
      if (!username) return toast.error("Username missing, user not created!");

      // Generate a random light color for user
      // review: this could be handled from server
      const color = "#000000".replace(/0/g, () => (8 + ~~(Math.random() * 8)).toString(16));

      // Set user provider state to pending which will set isChecking to true
      dispatch({ type: UserActionType.USER_CREATION_PENDING });

      // If the new user is created successfully then save it to the local storage,
      // if not, throw an error and set state to failed.
      await chatApi.createUser(username, color)
        .then((user) => {
          localStorageManager.setItem(user);
          dispatch({ type: UserActionType.USER_CREATION_SUCCESS, payload: user });
        })
        .catch((error) => {
          dispatch({ type: UserActionType.USER_CREATION_FAILED });
          throw new AppError(ErrorCode.APP_ERROR, "Could not create user", {
            data: error,
            logger: log,
            cb: () => { toast.error("Could not create user!") }
          })
        })
    },
    [chatApi, localStorageManager]
  );

  const value = useMemo(() => ({ user: state.user, isChecking: state.isChecking, state, createUser }), [createUser, state]);

  useEffect(() => {
    if (state.currentState === UserActionType.CHECKING_EXISTENCE) return;

    async function checkUser() {
      dispatch({ type: UserActionType.CHECKING_EXISTENCE });

      try {
        const storedUser = localStorageManager.getItem<ChatUser>();

        if (!storedUser?.userId) {
          dispatch({ type: UserActionType.USER_NOT_FOUND });
          throw new AppError(ErrorCode.MISSING_VALUE, "User non-existent in this client", { logger: log })
        }

        await fetchUser(storedUser.userId);

      } catch (error) {
        dispatch({ type: UserActionType.USER_NOT_FOUND });
        throw new AppError(ErrorCode.APP_ERROR, "Could not check user existence", {
          data: error,
          logger: log,
        })
      }
    }

    checkUser().catch((err) => { log.e("Could not check user existence", err) })
  }, []);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export { UserProvider, UserContext };
