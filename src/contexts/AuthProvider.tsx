import React, { createContext, ReactNode, useEffect, useMemo, useReducer } from "react";
import toast from "react-hot-toast";
import Logger from "node-logger-web";
import { ChatUser, ChatUserCredentials } from "@Types/common";
import ChatApi from "@Class/ChatApi";
import { AuthEvent } from "@Const/user";
import { UserState, AuthContextProps } from "@Types/providers";
import AppError, { ErrorCode, ErrorType } from "@Class/Error";
import getEnv from "@Util/getEnv";
import { useErrorBoundary } from "react-error-boundary";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useUserStore from '@Hook/useUserStore';
import Values from "@App/constants/values";

const AuthContext = createContext<AuthContextProps | undefined>(undefined);
const log = new Logger('Context<AuthProvider>', getEnv("LOGGING", import.meta.env.VITE_LOGGING) === 'true');

const userReducer = (state: UserState, type: AuthEvent): UserState => {
  if ([AuthEvent.CHECKING_EXISTENCE, AuthEvent.USER_CREATION_PENDING].includes(type)) {
    return { isChecking: true, currentState: type, isAuth: false };
  }

  if (type === AuthEvent.USER_LOGGED_IN) {
    return { isChecking: false, currentState: type, isAuth: true }
  }

  return { isChecking: false, currentState: type, isAuth: false };
};


const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const store = useUserStore();
  const queryClient = useQueryClient();
  const { showBoundary } = useErrorBoundary();
  const [state, dispatch] = useReducer(userReducer, { isChecking: true, currentState: null, isAuth: false });

  const chatApi = useMemo(() => new ChatApi(store.user), [store.user]);

  // User Login query
  const { data: user, error: userError, isError: userIsError, isSuccess: userIsAuth } = useQuery({
    queryKey: ["user", store.user?.token],
    queryFn: () => chatApi.login(store.user),
    enabled: !!store.user?.token,
  });

  const createUser = useMutation({
    mutationFn: (user: ChatUserCredentials) => {
      if (!user.password || !user.username) {
        toast.error("Username or password missing, user not created!");
        return Promise.reject("Missing username");
      }
      return chatApi.createUser(user);
    },
    onMutate: () => {
      dispatch(AuthEvent.USER_CREATION_PENDING);
    },
    onSuccess: (user: ChatUser) => {
      store.setUser(user);
      queryClient.setQueryData(["user", user.userId], user);
      dispatch(AuthEvent.USER_CREATION_SUCCESS);
    },
    onError: (error: any) => {
      dispatch(AuthEvent.USER_CREATION_FAILED);
      if (!AppError.isError(error)) return;

      if (error.options) {
        const isCORS = error.options.type === ErrorType.CORS;
        showBoundary(
          new AppError(
            isCORS ? ErrorCode.NOT_AUTHORIZED : ErrorCode.API_ERROR,
            isCORS ? "Connection blocked by CORS policy" : error.message,
            {
              logger: log,
              data: error,
            }
          )
        );
      }
    },
  });

  // User Login event handlers
  useEffect(() => {
    if (!store.user) {
      log.e("User not found!")
      dispatch(AuthEvent.USER_NOT_FOUND);
    }

    if (userIsAuth && user) {
      dispatch(AuthEvent.USER_LOGGED_IN);
    }

    if (userIsError && userError) {
      log.e("Error fetching user:", userError.message);

      if (!AppError.isError(userError)) return;

      switch (userError.options?.status) {
        case Values.HttpStatus.NOT_FOUND:
          dispatch(AuthEvent.USER_NOT_FOUND);
          break;
        case Values.HttpStatus.EXPIRED_TOKEN:
          dispatch(AuthEvent.USER_TOKEN_EXPIRED);
          break
        case Values.HttpStatus.UNAUTHORIZED:
          dispatch(AuthEvent.USER_UNAUTHORIZED);
          if (userError.options.type) {
            const isCORS = userError.options.type === ErrorType.CORS;
            showBoundary(
              new AppError(
                isCORS ? ErrorCode.NOT_AUTHORIZED : ErrorCode.API_ERROR,
                isCORS ? "Connection blocked by CORS policy" : userError.message,
                {
                  logger: log,
                  data: userError,
                }
              )
            );
          }
          break;
        default:
          break;
      }
    }
  }, [store.user, userIsAuth, user, userIsError, userError, showBoundary]);

  const value = useMemo(
    () => ({
      state,
      createUser: createUser.mutate,
    }),
    [state, createUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthProvider, AuthContext };
