import React, { createContext, ReactNode, useEffect, useMemo, useReducer } from "react";
import toast from "react-hot-toast";
import Logger from "node-logger-web";
import { ChatUser } from "@Types/common";
import ChatApi from "@Class/ChatApi";
import { AuthEvent } from "@Const/user";
import { UserState, AuthContextProps } from "@Types/providers";
import AppError, { ErrorCode, ErrorType } from "@Class/Error";
import getEnv from "@Util/getEnv";
import { useErrorBoundary } from "react-error-boundary";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useUserStore from '@Hook/useUserStore';

const AuthContext = createContext<AuthContextProps | undefined>(undefined);
const log = new Logger('Context<AuthProvider>', getEnv("LOGGING", import.meta.env.VITE_LOGGING) === 'true');

const userReducer = (state: UserState, type: AuthEvent): UserState => {
  if ([
    AuthEvent.CHECKING_EXISTENCE,
    AuthEvent.USER_CREATION_PENDING
  ].includes(type)) {
    return { isChecking: true, currentState: type };
  }

  return { isChecking: false, currentState: type };
};


const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const store = useUserStore();
  const queryClient = useQueryClient();
  const { showBoundary } = useErrorBoundary();
  const [state, dispatch] = useReducer(userReducer, { isChecking: true, currentState: null });

  const chatApi = useMemo(
    () => new ChatApi(getEnv("API_URL", import.meta.env.VITE_API_URL), store.user),
    [store.user]
  );

  const { data: fetchedUser, error: userError, isError: userIsError, isSuccess: userIsSuccess } = useQuery({
    queryKey: ["user", store.user?.userId],
    queryFn: () => chatApi.fetchUser(store.user!.userId),
    enabled: !!store.user?.userId,
  });

  const createUser = useMutation({
    mutationFn: (username: string) => {
      if (!username) {
        toast.error("Username missing, user not created!");
        return Promise.reject("Missing username");
      }
      return chatApi.createUser(username);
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

      if (AppError.isAppError(error) && error.options) {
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

  useEffect(() => {
    if (!store.user) {
      log.e("User not found!")
      dispatch(AuthEvent.USER_NOT_FOUND);
    } 

    if (userIsSuccess && fetchedUser) {
      dispatch(AuthEvent.USER_FOUND);
    }

    if (userIsError && userError) {
      log.e("Error fetching user:", userError.message);

      if (!AppError.isAppError(userError)) return;

      if (userError.options?.status === 404) {
        dispatch(AuthEvent.USER_NOT_FOUND);
      }

      if (userError.options?.type && userError.options.status === 401) {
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
    }
  }, [store.user, userIsSuccess, fetchedUser, userIsError, userError, showBoundary]);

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
